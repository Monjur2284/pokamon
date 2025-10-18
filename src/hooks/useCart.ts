import { useState, useEffect, useMemo } from "react";

export type CartItem = {
  id: number;
  name: string;
  type: string;
  price: number;
  img: string;
  qty: number;
};

export default function useCart() {
  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem("cart");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  const addToCart = (product: Omit<CartItem, "qty">) => {
    setCart((prev) => {
      const found = prev.find((p) => p.id === product.id);
      if (found) {
        return prev.map((p) => (p.id === product.id ? { ...p, qty: p.qty + 1 } : p));
      }
      return [...prev, { ...product, qty: 1 }];
    });
  };

  const removeFromCart = (id: number) => setCart((prev) => prev.filter((p) => p.id !== id));

  const changeQty = (id: number, delta: number) =>
    setCart((prev) => prev.map((p) => (p.id === id ? { ...p, qty: Math.max(1, p.qty + delta) } : p)));

  const clearCart = () => setCart([]);

  const itemCount = useMemo(() => cart.reduce((sum, p) => sum + p.qty, 0), [cart]);
  const total = useMemo(() => cart.reduce((sum, p) => sum + p.qty * p.price, 0), [cart]);

  return { cart, addToCart, removeFromCart, changeQty, clearCart, itemCount, total };
}
