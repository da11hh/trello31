import express from "express";
import session from "express-session";
import MemoryStore from "memorystore";
import connectPgSimple from "connect-pg-simple";
import { createServer } from "http";
import { WebSocketServer } from "ws";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { setupVite } from "./vite.js";
import { setupRoutes } from "./routes.js";
import { setupAuth } from "./replitAuth.js";
import { seedDevelopmentData } from "./db.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const isProduction = process.env.NODE_ENV === "production";
const port = process.env.PORT || (isProduction ? 5000 : 3001);

// Create Express app
const app = express();
const server = createServer(app);

// Session configuration
const sessionSecret = process.env.SESSION_SECRET || "default-dev-secret";

// Use PostgreSQL for session storage if DATABASE_URL is available, otherwise fallback to memory
let sessionStore;
if (process.env.DATABASE_URL && !isProduction) {
  // In development, use PostgreSQL sessions for persistence
  const PgSession = connectPgSimple(session);
  sessionStore = new PgSession({
    conObject: {
      connectionString: process.env.DATABASE_URL,
    },
    tableName: 'user_sessions',
    createTableIfMissing: true,
  });
} else if (isProduction && process.env.DATABASE_URL) {
  // In production, definitely use PostgreSQL sessions
  const PgSession = connectPgSimple(session);
  sessionStore = new PgSession({
    conObject: {
      connectionString: process.env.DATABASE_URL,
    },
    tableName: 'user_sessions',
    createTableIfMissing: true,
  });
} else {
  // Fallback to memory store for development without DATABASE_URL
  const MemoryStoreFactory = MemoryStore(session);
  sessionStore = new MemoryStoreFactory({
    checkPeriod: 86400000 // prune expired entries every 24h
  });
}

app.use(session({
  secret: sessionSecret,
  resave: false,
  saveUninitialized: false,
  store: sessionStore,
  cookie: {
    secure: isProduction, // Use secure cookies in production
    httpOnly: true,
    maxAge: 24 * 60 * 60 * 1000 // 24 hours
  }
}));

// Parse JSON bodies
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Serve uploaded files
app.use('/uploads', express.static(path.join(__dirname, '../uploads')));

// Setup authentication
if (process.env.AUTH_DISABLED !== "true") {
  setupAuth(app);
}

// Setup API routes
setupRoutes(app);


// Board rooms management
interface BoardRoom {
  boardId: string;
  clients: Set<any>;
}

interface ExtendedWebSocket extends WebSocket {
  boardId?: string;
  userId?: string;
}

const boardRooms = new Map<string, BoardRoom>();

// Helper function to get or create a board room
function getBoardRoom(boardId: string): BoardRoom {
  if (!boardRooms.has(boardId)) {
    boardRooms.set(boardId, { boardId, clients: new Set() });
  }
  return boardRooms.get(boardId)!;
}

// Helper function to join a board room
function joinBoardRoom(ws: ExtendedWebSocket, boardId: string) {
  // Leave previous room if any
  if (ws.boardId) {
    leaveBoardRoom(ws, ws.boardId);
  }
  
  const room = getBoardRoom(boardId);
  room.clients.add(ws);
  ws.boardId = boardId;
  
  console.log(`Client joined board room: ${boardId} (${room.clients.size} clients)`);
}

// Helper function to leave a board room
function leaveBoardRoom(ws: ExtendedWebSocket, boardId: string) {
  const room = boardRooms.get(boardId);
  if (room) {
    room.clients.delete(ws);
    if (room.clients.size === 0) {
      boardRooms.delete(boardId);
      console.log(`Removed empty board room: ${boardId}`);
    } else {
      console.log(`Client left board room: ${boardId} (${room.clients.size} clients remaining)`);
    }
  }
  ws.boardId = undefined;
}

// Function to emit board events (to be exported for use in routes)
export function emitBoardEvent(boardId: string, eventType: string, payload: any, excludeUserId?: string) {
  const room = boardRooms.get(boardId);
  if (!room) return;
  
  const eventData = {
    type: eventType,
    boardId,
    payload,
    timestamp: Date.now()
  };
  
  const message = JSON.stringify(eventData);
  
  room.clients.forEach((client: ExtendedWebSocket) => {
    if (client.readyState === 1 && 
        (!excludeUserId || client.userId !== excludeUserId)) {
      client.send(message);
    }
  });
  
  console.log(`Emitted ${eventType} to board ${boardId} (${room.clients.size} clients)`);
}

// Setup WebSocket server
const wss = new WebSocketServer({ server });

wss.on('connection', (ws: ExtendedWebSocket) => {
  console.log('WebSocket client connected');
  
  ws.on('message', (message: Buffer) => {
    try {
      const data = JSON.parse(message.toString());
      console.log('WebSocket message received:', data);
      
      // Handle different message types
      switch (data.type) {
        case 'join_board':
          if (data.boardId) {
            ws.userId = data.userId;
            joinBoardRoom(ws, data.boardId);
            
            // Send confirmation
            ws.send(JSON.stringify({
              type: 'joined_board',
              boardId: data.boardId,
              timestamp: Date.now()
            }));
          }
          break;
          
        case 'leave_board':
          if (ws.boardId) {
            leaveBoardRoom(ws, ws.boardId);
          }
          break;
          
        case 'board:card:created':
        case 'board:card:updated':
        case 'board:card:moved':
        case 'board:list:created':
        case 'board:list:updated':
        case 'board:label:created':
        case 'board:member:added':
        case 'board:comment:added':
        case 'board:checklist:updated':
          // Broadcast board events to room
          if (ws.boardId) {
            emitBoardEvent(ws.boardId, data.type, data.payload, ws.userId);
          }
          break;
          
        default:
          // Legacy: Broadcast to all connected clients for backward compatibility
          wss.clients.forEach((client) => {
            if (client !== ws && client.readyState === 1) {
              client.send(JSON.stringify(data));
            }
          });
      }
    } catch (error) {
      console.error('WebSocket message error:', error);
    }
  });
  
  ws.on('close', () => {
    console.log('WebSocket client disconnected');
    if (ws.boardId) {
      leaveBoardRoom(ws, ws.boardId);
    }
  });
  
  ws.on('error', (error: Error) => {
    console.error('WebSocket error:', error);
  });
});

// Start server with automatic database seeding
async function startServer() {
  // Initialize development data before starting server
  await seedDevelopmentData();
  
  // Setup static files for production only
  if (isProduction) {
    // Serve static files in production
    app.use(express.static(path.join(__dirname, "../dist/public")));
    
    // Catch-all handler for SPA routing
    app.get("*", (req, res) => {
      res.sendFile(path.join(__dirname, "../dist/public/index.html"));
    });
  }
  
  server.listen(Number(port), "0.0.0.0", () => {
    console.log(`🚀 Server running on http://0.0.0.0:${port}`);
    console.log(`📦 Environment: ${process.env.NODE_ENV || 'development'}`);
    console.log(`🔒 Auth: ${process.env.AUTH_DISABLED === "true" ? 'Disabled' : 'Enabled'}`);
  });
}

startServer().catch(console.error);