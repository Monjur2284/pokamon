import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CartItem } from "../hooks/useCart";

type CartHookType = {
  cart: CartItem[];
  removeFromCart: (id: number) => void;
  changeQty: (id: number, delta: number) => void;
  total: number;
  itemCount: number;
};

type Props = {
  open: boolean;
  setOpen: (v: boolean) => void;
  setCheckoutOpen: (v: boolean) => void;
  cartHook: CartHookType;
};

export default function CartModal({ open, setOpen, setCheckoutOpen, cartHook }: Props) {
  const { cart, removeFromCart, changeQty, total, itemCount } = cartHook;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 flex justify-end bg-black bg-opacity-40"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="flex flex-col h-full p-6 bg-white w-96"
            initial={{ x: 300 }}
            animate={{ x: 0 }}
            exit={{ x: 300 }}
          >
            <h2 className="mb-4 text-2xl font-bold text-red-600">Your Cart</h2>

            <div className="flex-1 space-y-4 overflow-auto">
              {cart.length === 0 ? (
                <p className="text-gray-500">Cart is empty.</p>
              ) : (
                cart.map((item) => (
                  <div key={item.id} className="flex items-center justify-between gap-2 pb-2 border-b">
                    <img src={item.img} alt={item.name} className="object-contain w-16 h-16 rounded-lg" />
                    <div className="flex-1 text-left">
                      <h3 className="font-semibold">{item.name}</h3>
                      <p className="text-sm text-gray-500">Type: {item.type}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <button onClick={() => changeQty(item.id, -1)} className="px-2 py-1 border rounded hover:bg-gray-100">-</button>
                        <span>{item.qty}</span>
                        <button onClick={() => changeQty(item.id, 1)} className="px-2 py-1 border rounded hover:bg-gray-100">+</button>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold">${(item.price * item.qty).toFixed(2)}</p>
                      <button onClick={() => removeFromCart(item.id)} className="mt-1 text-xs text-red-600 hover:underline">Remove</button>
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="pt-4 mt-4 border-t">
              <div className="flex justify-between mb-3">
                <span>Total ({itemCount} items)</span>
                <span className="font-bold text-red-600">${total.toFixed(2)}</span>
              </div>
              <div className="flex flex-col gap-3">
                <button onClick={() => { setCheckoutOpen(true); setOpen(false); }} className="py-2 text-white transition bg-red-600 rounded-xl hover:bg-red-700">
                  Checkout
                </button>
                <button onClick={() => setOpen(false)} className="py-2 transition border rounded-xl hover:bg-gray-100">
                  Close
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
