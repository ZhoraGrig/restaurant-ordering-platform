import client from './client';
import type { Order, OrderItem } from '../types';

export const createOrder = (data: {
  items: OrderItem[];
  total: number;
  address: string;
  apartment?: string;
  floor?: string;
  intercom?: string;
  entrance?: string;
  phone?: string;
  paymentMethod: 'cash' | 'terminal';
}) => client.post<Order>('/orders', data).then((r) => r.data);

export const getMyOrders = () =>
  client.get<Order[]>('/orders/my').then((r) => r.data);

export const getAllOrders = () =>
  client.get<Order[]>('/orders').then((r) => r.data);

export const updateOrderStatus = (id: string, status: string) =>
  client.patch<Order>(`/orders/${id}/status`, { status }).then((r) => r.data);
