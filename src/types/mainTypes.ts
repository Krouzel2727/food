export interface User {
  id: number;
  name: string;
  balance: number;
  initials?: string;
}

export interface Product {
  id: number;
  name: string;
  price: number;
  imageUrl?: string;
}

export interface OrderItem {
  id: number;
  count: number;
}

export interface OrderPayload {
  userId: number;
  items: OrderItem[];
}