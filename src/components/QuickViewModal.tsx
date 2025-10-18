import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CartItem } from "../hooks/useCart";

type Props = {
  open: boolean;
  setOpen: (value: boolean) => void;
  product: CartItem;
  addToCart: (product: CartItem) => void;
};

export default function QuickViewModal({ open, setOpen, product, addToCart }: Props) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0.8 }}
            className="bg-white rounded-2xl p-6 w-80 max-h-[90vh] overflow-auto"
          >
            <h3 className="mb-4 text-2xl font-bold text-red-600">{product.name}</h3>
            <img src={product.img} alt={product.name} className="object-contain w-48 h-48 mx-auto mb-4" />
            <p className="mb-2 text-gray-500">Type: {product.type}</p>
            <p className="mb-4 font-bold text-red-600">${product.price.toFixed(2)}</p>
            <button
              onClick={() => { addToCart(product); setOpen(false); }}
              className="w-full px-4 py-2 text-white bg-red-600 rounded-lg hover:bg-red-700"
            >
              Add to Cart
            </button>
            <button
              onClick={() => setOpen(false)}
              className="w-full px-4 py-2 mt-3 border rounded-lg"
            >
              Close
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
