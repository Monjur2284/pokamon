import React from "react";
import { motion } from "framer-motion";
import { CartItem } from "../hooks/useCart";

type CartHookType = {
  cart: CartItem[];
  addToCart: (product: Omit<CartItem, "qty">) => void;
};

type Props = {
  setCheckoutOpen: (v: boolean) => void;
  cartHook: CartHookType;
};

const productsData = [
  { id: 1, name: "Pikachu", type: "Electric", price: 19.99, img: "/images/pikachu.png" },
  { id: 2, name: "Charmander", type: "Fire", price: 17.99, img: "/images/charmander.png" },
  { id: 3, name: "Bulbasaur", type: "Grass", price: 18.5, img: "/images/bulbasaur.png" },
  { id: 4, name: "Squirtle", type: "Water", price: 16.75, img: "/images/squirtle.png" },
];

export default function Products({ setCheckoutOpen, cartHook }: Props) {
  const { addToCart } = cartHook;

  return (
    <section id="products" className="px-6 py-20 bg-yellow-50">
      <h3 className="mb-12 text-4xl font-bold text-center text-red-600">Pokémon Products</h3>
      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-4">
        {productsData.map((poke) => (
          <motion.div
            key={poke.id}
            whileHover={{ scale: 1.03 }}
            className="p-4 text-center transition bg-white shadow-md rounded-2xl hover:shadow-xl"
          >
            <img src={poke.img} alt={poke.name} className="object-contain w-32 h-32 mx-auto mb-4" />
            <h4 className="text-xl font-semibold text-gray-800">{poke.name}</h4>
            <p className="text-gray-500">Type: {poke.type}</p>
            <div className="mt-2 font-bold text-red-600">${poke.price.toFixed(2)}</div>
            <div className="flex flex-wrap justify-center gap-3 mt-4">
              <button
                onClick={() => addToCart(poke)}
                className="px-4 py-2 text-white bg-red-500 rounded-xl hover:bg-red-600"
              >
                Add to Cart
              </button>
              <button
                onClick={() => {
                  addToCart(poke);
                  setCheckoutOpen(true);
                }}
                className="px-4 py-2 text-white bg-amber-400 rounded-xl hover:bg-amber-500"
              >
                Buy Now
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
