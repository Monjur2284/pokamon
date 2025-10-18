import React from "react";
import { motion } from "framer-motion";

export default function About() {
  return (
    <section id="about" className="px-6 py-20 bg-white">
      <motion.div
        className="grid items-center max-w-5xl gap-12 mx-auto md:grid-cols-2"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        <div>
          <h2 className="mb-4 text-4xl font-bold text-red-600">About Pokamon World</h2>
          <p className="mb-4 text-gray-700">
            Pokamon World is your ultimate destination to explore, collect, and battle Pokémon. Join trainers from all around the globe and experience exciting adventures.
          </p>
          <p className="text-gray-700">
            Discover rare Pokémon, participate in challenges, and build your dream team. Our platform combines professional design with a seamless interactive experience.
          </p>
        </div>
        <div className="flex justify-center">
          <img src="/images/about-pokemon.png" alt="About Pokémon" className="object-cover w-full max-w-md shadow-lg rounded-2xl" />
        </div>
      </motion.div>
    </section>
  );
}
