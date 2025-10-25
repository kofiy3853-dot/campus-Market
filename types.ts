
// Define shared types for the application.

export interface Seller {
  name: string;
  avatarUrl: string;
}

export interface Comment {
  author: string;
  text: string;
  date: string;
}

export interface Product {
  id: number;
  name:string;
  price: number;
  category: string;
  description: string;
  imageUrl: string;
  seller: Seller;
  comments?: Comment[];
}

// A simplified User type for authentication context
export interface User {
    id: string;
    name: string;
    email: string;
    avatarUrl?: string;
}
