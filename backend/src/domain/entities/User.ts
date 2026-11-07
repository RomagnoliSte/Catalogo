export interface User {
  id: string;
  name: string;
  email: string;
  role: 'representative' | 'customer' | 'admin';
  avatarInitials: string;
  clientAtendente?: string; // ex: "Meu cliente final LTDA"
}

