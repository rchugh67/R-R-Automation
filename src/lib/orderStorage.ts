import { SparePartOrder, OrderStatus } from "../types/orders";

const ORDER_STORAGE_KEY = "rr_automation_orders";

export function getOrders(): SparePartOrder[] {
  const rawValue = localStorage.getItem(ORDER_STORAGE_KEY);
  if (!rawValue) {
    return [];
  }

  try {
    const parsed = JSON.parse(rawValue) as SparePartOrder[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveOrder(order: SparePartOrder): void {
  const orders = getOrders();
  orders.unshift(order);
  localStorage.setItem(ORDER_STORAGE_KEY, JSON.stringify(orders));
}

export function updateOrderStatus(orderId: string, status: OrderStatus): SparePartOrder[] {
  const orders = getOrders().map((order) =>
    order.id === orderId ? { ...order, status } : order
  );
  localStorage.setItem(ORDER_STORAGE_KEY, JSON.stringify(orders));
  return orders;
}
