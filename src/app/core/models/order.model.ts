export type OrderStatus = 'PENDING' | 'VERIFIED' | 'PICKED_UP';

export interface Order {
  id?: number;
  drugId: number;
  quantity: number;
  doctorEmail: string;
  status: OrderStatus;
  totalPrice: number;
  orderDate?: string;
}

export interface OrderRequest {
  drugId: number;
  quantity: number;
  doctorEmail: string;
}

export interface SalesReport {
  orders: Order[];
  totalRevenue: number;
}