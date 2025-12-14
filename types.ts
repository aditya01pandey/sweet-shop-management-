export enum UserRole {
  ADMIN = 'ADMIN',
  CUSTOMER = 'CUSTOMER',
}

export interface User {
  id: string;
  username: string;
  email: string;
  role: UserRole;
}

export interface Sweet {
  id: string;
  name: string;
  description: string;
  category: string;
  price: number;
  quantity: number;
  imageUrl?: string;
}

export interface AuthResponse {
  user: User;
  token: string;
}

export interface SweetFilter {
  search: string;
  category: string;
  minPrice?: number;
  maxPrice?: number;
}
