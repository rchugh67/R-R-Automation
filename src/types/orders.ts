export type OrderStatus = "new" | "processing" | "completed";

export interface OrderItem {
  productId: string;
  name: string;
  unitPrice: number | null;
  quantity: number;
}

export interface CustomerDetails {
  name: string;
  phone: string;
  email: string;
  address: string;
}

export interface SparePartOrder {
  id: string;
  items: OrderItem[];
  customer: CustomerDetails;
  notes: string;
  totalAmount: number;
  status: OrderStatus;
  createdAt: string;
}
