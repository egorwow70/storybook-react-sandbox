export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  role: 'admin' | 'user' | 'guest';
}

export interface UserProfile extends User {
  bio?: string;
  createdAt: Date;
  lastLogin?: Date;
}
