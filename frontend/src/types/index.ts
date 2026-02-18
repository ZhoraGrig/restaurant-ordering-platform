export interface User {
  _id: string;
  email: string;
  address: string;
  apartment: string;
  floor: string;
  intercom: string;
  entrance: string;
  phone: string;
  role: 'USER' | 'ADMIN';
}

export interface Category {
  _id: string;
  name: string;
}

export interface Product {
  _id: string;
  name: string;
  price: number;
  description: string;
  image: string;
  categoryId: Category | string;
}

export interface OrderItem {
  productId: string;
  name: string;
  price: number;
  quantity: number;
}

export interface Order {
  _id: string;
  userId: string;
  items: OrderItem[];
  total: number;
  address: string;
  apartment: string;
  floor: string;
  intercom: string;
  entrance: string;
  phone: string;
  paymentMethod: 'cash' | 'terminal';
  status: 'pending' | 'preparing' | 'on_the_way' | 'delivered';
  createdAt: string;
}

export interface CartItem {
  productId: string;
  name: string;
  price: number;
  quantity: number;
  image?: string;
}

export interface AuthResponse {
  access_token: string;
}

export interface AnalyticsStats {
  totalRevenue: number;
  totalOrders: number;
  totalUsers: number;
  totalProducts: number;
  ordersByStatus: Record<string, number>;
  revenueByDay: { date: string; revenue: number }[];
  topProducts: { name: string; totalQty: number }[];
  recentOrders: { id: string; total: number; status: string; createdAt: string }[];
}
