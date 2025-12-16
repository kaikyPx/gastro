export enum PaymentMethod {
  CREDIT = 'Crédito',
  DEBIT = 'Débito',
  CASH = 'Dinheiro',
  PIX = 'PIX'
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  costPrice: number; // Custo de Mercadoria Vendida (CMV)
  category: string;
  imageUrl: string;
  active: boolean;
}

export interface OrderItem {
  productId: string;
  productName: string;
  quantity: number;
  unitPrice: number;
  costPrice: number; // Snapshot cost at time of order
  total: number;
}

export interface Order {
  id: string;
  createdAt: string; // ISO String
  items: OrderItem[];
  totalAmount: number;
  paymentMethod: PaymentMethod;
  status: 'completed' | 'cancelled';
}

export interface User {
  id: string;
  name: string;
  restaurantName: string;
  email: string;
}

export interface DashboardStats {
  todaySales: number;
  todayProfit: number;
  todayOrders: number;
  averageTicket: number;
  topProduct: string;
  salesHistory: { date: string; amount: number; profit: number }[];
}

export interface NotificationPayload {
  recipient: string;
  subject: string;
  body: string;
  generatedAt: string;
}