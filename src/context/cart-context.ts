import { createContext } from "react";
import type { ToastItem, ToastType } from "../components/ToastContainer";
import type { Product } from "../data/products";
import type { CartItem } from "../utils/cart";

export type CartContextValue = {
  items: CartItem[];
  count: number;
  total: number;
  toasts: ToastItem[];
  add: (product: Product, quantity?: number) => void;
  changeQuantity: (productId: number, quantity: number) => void;
  remove: (productId: number) => void;
  clear: () => void;
  pushToast: (type: ToastType, message: string) => void;
  dismissToast: (id: number) => void;
};

export const CartContext = createContext<CartContextValue | null>(null);
