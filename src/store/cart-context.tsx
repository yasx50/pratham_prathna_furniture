"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { productById, type Product } from "@/features/products/data";

const STORAGE_KEY = "pratham-prarthana-cart";

export type CartItem = {
  productId: string;
  quantity: number;
};

type CartSnapshot = {
  items: CartItem[];
  ready: boolean;
  storageError: string | null;
};

type CartContextValue = {
  items: CartItem[];
  count: number;
  subtotal: number;
  ready: boolean;
  storageError: string | null;
  addItem: (product: Product) => void;
  removeItem: (productId: string) => void;
  setQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);
const EMPTY_SNAPSHOT: CartSnapshot = {
  items: [],
  ready: false,
  storageError: null,
};
let snapshot = EMPTY_SNAPSHOT;
let storageLoaded = false;
const listeners = new Set<() => void>();

function notifyListeners() {
  listeners.forEach((listener) => listener());
}

function isCartItem(value: unknown): value is CartItem {
  if (!value || typeof value !== "object") return false;
  const item = value as Record<string, unknown>;

  return (
    typeof item.productId === "string" &&
    productById.has(item.productId) &&
    typeof item.quantity === "number" &&
    Number.isInteger(item.quantity) &&
    item.quantity > 0
  );
}

function readStorage(): CartSnapshot {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (!saved) return { items: [], ready: true, storageError: null };

    const parsed: unknown = JSON.parse(saved);
    if (!Array.isArray(parsed)) {
      return {
        items: [],
        ready: true,
        storageError: "Your saved cart could not be read.",
      };
    }

    const items = parsed.filter(isCartItem);
    return {
      items,
      ready: true,
      storageError:
        items.length === parsed.length
          ? null
          : "Some saved cart items could not be restored.",
    };
  } catch {
    return {
      items: [],
      ready: true,
      storageError: "Cart changes may not be saved in this browser.",
    };
  }
}

function loadStorage() {
  if (storageLoaded || typeof window === "undefined") return;
  snapshot = readStorage();
  storageLoaded = true;
  notifyListeners();
}

function handleStorageChange(event: StorageEvent) {
  if (event.key !== STORAGE_KEY && event.key !== null) return;
  snapshot =
    event.newValue === null
      ? { items: [], ready: true, storageError: null }
      : readStorage();
  storageLoaded = true;
  notifyListeners();
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  if (typeof window !== "undefined") {
    loadStorage();
    window.addEventListener("storage", handleStorageChange);
  }

  return () => {
    listeners.delete(listener);
    if (typeof window !== "undefined") {
      window.removeEventListener("storage", handleStorageChange);
    }
  };
}

function getSnapshot() {
  return snapshot;
}

function getServerSnapshot() {
  return EMPTY_SNAPSHOT;
}

function saveItems(items: CartItem[]) {
  let storageError = snapshot.storageError;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    storageError = null;
  } catch {
    storageError = "Cart changes may not be saved in this browser.";
  }
  snapshot = { items, ready: true, storageError };
  notifyListeners();
}

export function CartProvider({ children }: { children: ReactNode }) {
  const { items, ready, storageError } = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot,
  );

  const addItem = useCallback((product: Product) => {
    const current = snapshot.items;
    const existing = current.find((item) => item.productId === product.id);
    const next = existing
      ? current.map((item) =>
          item.productId === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        )
      : [...current, { productId: product.id, quantity: 1 }];
    saveItems(next);
  }, []);

  const removeItem = useCallback((productId: string) => {
    saveItems(snapshot.items.filter((item) => item.productId !== productId));
  }, []);

  const setQuantity = useCallback((productId: string, quantity: number) => {
    if (!Number.isInteger(quantity) || quantity < 1) return;
    saveItems(
      snapshot.items.map((item) =>
        item.productId === productId ? { ...item, quantity } : item,
      ),
    );
  }, []);

  const clearCart = useCallback(() => saveItems([]), []);

  const value = useMemo<CartContextValue>(() => {
    const count = items.reduce((total, item) => total + item.quantity, 0);
    const subtotal = items.reduce((total, item) => {
      const product = productById.get(item.productId);
      return total + (product ? product.price * item.quantity : 0);
    }, 0);

    return {
      items,
      count,
      subtotal,
      ready,
      storageError,
      addItem,
      removeItem,
      setQuantity,
      clearCart,
    };
  }, [addItem, clearCart, items, ready, removeItem, setQuantity, storageError]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const cart = useContext(CartContext);
  if (!cart) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return cart;
}
