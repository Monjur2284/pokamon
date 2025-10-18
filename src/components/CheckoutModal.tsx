import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CartItem } from "../hooks/useCart";

type CartHookType = {
  cart: CartItem[];
  total: number;
  itemCount: number;
  clearCart: () => void;
};

type Props = {
  open: boolean;
  setOpen: (v: boolean) => void;
  cartHook: CartHookType;
};

export default function CheckoutModal({ open, setOpen, cartHook }: Props) {
  const { total, itemCount, clearCart } = cartHook;

  const [info, setInfo] = useState({ name: "", email: "", address: "", country: "", cardNumber: "", expiry: "", cvc: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Order Confirmed!\nName: ${info.name}\nEmail: ${info.email}\nAddress: ${info.address}, ${info.country}\nItems: ${itemCount}\nTotal: $${total.toFixed(2)}`);
    clearCart();
    setOpen(false);
    setInfo({ name: "", email: "", address: "", country: "", cardNumber: "", expiry: "", cvc: "" });
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-40" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <motion.div className="bg-white rounded-2xl p-6 w-full max-w-md max-h-[90vh] overflow-auto" initial={{ scale: 0.8 }} animate={{ scale: 1 }} exit={{ scale: 0.8 }}>
            <h2 className="mb-4 text-2xl font-bold text-red-600">Checkout</h2>

            <form className="flex flex-col gap-3" onSubmit={handleSubmit}>
              <input type="text" required placeholder="Name" className="p-3 border rounded-xl" value={info.name} onChange={(e) => setInfo({ ...info, name: e.target.value })} />
              <input type="email" required placeholder="Email" className="p-3 border rounded-xl" value={info.email} onChange={(e) => setInfo({ ...info, email: e.target.value })} />
              <input type="text" required placeholder="Address" className="p-3 border rounded-xl" value={info.address} onChange={(e) => setInfo({ ...info, address: e.target.value })} />
              <input type="text" required placeholder="Country" className="p-3 border rounded-xl" value={info.country} onChange={(e) => setInfo({ ...info, country: e.target.value })} />
              <input type="text" required placeholder="Card Number" className="p-3 border rounded-xl" value={info.cardNumber} onChange={(e) => setInfo({ ...info, cardNumber: e.target.value })} />
              <div className="flex gap-2">
                <input type="text" required placeholder="MM/YY" className="flex-1 p-3 border rounded-xl" value={info.expiry} onChange={(e) => setInfo({ ...info, expiry: e.target.value })} />
                <input type="text" required placeholder="CVC" className="flex-1 p-3 border rounded-xl" value={info.cvc} onChange={(e) => setInfo({ ...info, cvc: e.target.value })} />
              </div>
              <button type="submit" className="py-2 mt-2 text-white transition bg-red-600 rounded-xl hover:bg-red-700">Confirm Order</button>
              <button type="button" onClick={() => setOpen(false)} className="py-2 mt-1 border rounded-xl hover:bg-gray-100">Cancel</button>
            </form>

            <div className="flex justify-between mt-4 font-bold text-red-600">
  <span>Total ({cartHook.itemCount} items):</span>
  <span>${cartHook.total.toFixed(2)}</span>
</div>

          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
