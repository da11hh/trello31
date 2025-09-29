// User types
export interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string | null;
  createdAt: Date;
  updatedAt: Date;
}

// Express session types
declare global {
  namespace Express {
    interface User {
      id: string;
      email: string;
      name: string;
      avatar?: string | null;
    }
  }
}

// API Response types
export interface ApiResponse<T = any> {
  data?: T;
  error?: string;
  message?: string;
}

// Workspace types
export interface Workspace {
  id: string;
  name: string;
  description?: string | null;
  ownerId: string;
  createdAt: Date;
  updatedAt: Date;
}

// Page types
export interface Page {
  id: string;
  title: string;
  icon?: string | null;
  workspaceId: string;
  parentId?: string | null;
  createdById: string;
  createdAt: Date;
  updatedAt: Date;
}

// Board types
export interface Board {
  id: string;
  title: string;
  description?: string | null;
  workspaceId: string;
  createdById: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface BoardList {
  id: string;
  title: string;
  boardId: string;
  position: number;
  color?: string | null;
  archivedAt?: Date | null;
  createdAt: Date;
  updatedAt: Date;
}

export interface Card {
  id: string;
  title: string;
  description?: string | null;
  listId: string;
  assigneeId?: string | null;
  assignedTo?: string | string[] | null;
  dueDate?: Date | null;
  startDate?: Date | null;
  position: number;
  labels?: any;
  coverColor?: string | null;
  archivedAt?: Date | null;
  isCompleted?: boolean;
  createdById: string;
  createdAt: Date;
  updatedAt: Date;
}

// API Response types
export interface FavoriteBoardResponse {
  isFavorite: boolean;
}

export interface FavoriteBoardsResponse {
  favoriteBoards: Board[];
}

// Database types
export interface Database {
  id: string;
  name: string;
  description?: string | null;
  schema?: any;
  workspaceId: string;
  createdById: string;
  createdAt: Date;
  updatedAt: Date;
}

// Block types
export interface Block {
  id: string;
  type: string;
  content: any;
  pageId: string;
  parentId?: string | null;
  position: number;
  createdById: string;
  createdAt: Date;
  updatedAt: Date;
}

// Activity types
export interface Activity {
  id: string;
  type: string;
  description: string;
  entityType: string;
  entityId: string;
  workspaceId: string;
  userId: string;
  metadata?: any;
  createdAt: Date;
}

// Checklist types
export interface ChecklistItem {
  id: string;
  checklistId: string;
  title: string;
  completed: boolean;
  position: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface Checklist {
  id: string;
  cardId: string;
  title: string;
  position: number;
  createdAt: Date;
  updatedAt: Date;
  items?: ChecklistItem[];
  progress?: {
    completed: number;
    total: number;
  };
}