export interface AuthTokenPayload {
  userId: number;
  email: string;
  name: string;
}

export interface SafeUser {
  id: number;
  name: string;
  email: string;
  createdAt: Date;
}

declare global {
  namespace Express {
    interface Request {
      user?: AuthTokenPayload;
    }
  }
}
