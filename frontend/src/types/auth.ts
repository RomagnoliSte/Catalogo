export interface User {
  id: string;
  name: string;
  email: string;
  role: 'representative' | 'customer' | 'admin';
  avatarInitials: string;
  clientAtendente?: string;
}

export interface AuthResponse {
  user: User;
  token: string;
}

