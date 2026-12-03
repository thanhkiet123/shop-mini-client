import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import type { ToastItem, ToastType } from "../components/ToastContainer";
import type { Product } from "../data/products";
import {
  addToCart,
  calcTotal,
  countItems,
  removeFromCart,
  updateQuantity,
  type CartItem,
} from "../utils/cart";
import { CartContext, type CartContextValue } from "./cart-context";

const STORAGE_KEY = "shopmini-cart";

function loadInitialCart(): CartItem[] {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(loadInitialCart);
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const toastIdRef = useRef<number>(0);

  // Mỗi khi giỏ hàng đổi, lưu vào localStorage để F5 không bị mất
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  const dismissToast = useCallback((id: number) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const pushToast = useCallback(
    (type: ToastType, message: string) => {
      const id = ++toastIdRef.current;
      setToasts((prev) => [...prev.slice(-3), { id, type, message }]);
      window.setTimeout(() => {
        dismissToast(id);
      }, 3000);
    },
    [dismissToast]
  );

  const add = useCallback(
    (product: Product, quantity = 1) => {
      if (product.stock <= 0) {
        pushToast("error", `"${product.name}" hiện đã hết hàng.`);
        return;
      }

      const existing = items.find((item) => item.product.id === product.id);
      const currentQty = existing ? existing.quantity : 0;

      if (currentQty + quantity > product.stock) {
        pushToast(
          "warning",
          `Bạn chỉ có thể chọn tối đa ${product.stock} sản phẩm "${product.name}".`
        );
        return;
      }

      setItems((prev) => addToCart(prev, product, quantity));
      pushToast("success", `Đã thêm "${product.name}" vào giỏ hàng.`);
    },
    [items, pushToast]
  );

  const changeQuantity = useCallback((productId: number, quantity: number) => {
    setItems((prev) => updateQuantity(prev, productId, quantity));
  }, []);

  const remove = useCallback(
    (productId: number) => {
      setItems((prev) => removeFromCart(prev, productId));
      pushToast("warning", "Đã xóa sản phẩm khỏi giỏ hàng.");
    },
    [pushToast]
  );

  const clear = useCallback(() => {
    setItems([]);
    pushToast("warning", "Đã xóa toàn bộ giỏ hàng.");
  }, [pushToast]);

  const value: CartContextValue = {
    items,
    count: countItems(items),
    total: calcTotal(items),
    toasts,
    add,
    changeQuantity,
    remove,
    clear,
    pushToast,
    dismissToast,
  };

  return <CartContext value={value}>{children}</CartContext>;
}
