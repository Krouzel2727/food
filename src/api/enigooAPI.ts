import { User, Product, OrderPayload } from '../types/mainTypes';

const BASE_URL = process.env.EXPO_PUBLIC_API_URL;
const AUTH_TOKEN = process.env.EXPO_PUBLIC_API_TOKEN;

const headers = {
  'Authorization': AUTH_TOKEN,
  'Content-Type': 'application/json',
};

export const fetchUsers = async (): Promise<User[]> => {
  const response = await fetch(`${BASE_URL}/user`, { headers });
  if (!response.ok) throw new Error('Failed to fetch users');
  return response.json();
};

export const fetchProducts = async (): Promise<Product[]> => {
  const response = await fetch(BASE_URL, { headers });
  if (!response.ok) throw new Error('Failed to fetch products');
  return response.json();
};

export const postOrder = async (payload: OrderPayload): Promise<void> => {
  const response = await fetch(`${BASE_URL}/order`, {
    method: 'POST',
    headers,
    body: JSON.stringify(payload),
  });
  if (!response.ok) throw new Error('Failed to post order');
};