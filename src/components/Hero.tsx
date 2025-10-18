import React from "react";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative w-full h-[90vh] flex items-center justify-center overflow-hidden bg-gradient-to-r from-yellow-200 via-yellow-50 to-yellow-300">
      
      {/* Animated Background Shapes */}
      <motion.div
        className="absolute bg-red-300 rounded-full w-72 h-72 mix-blend-multiply filter blur-2xl opacity-30 animate-blob"
        initial={{ scale: 0 }}
        animate={{ scale: 1.2, rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, repeatType: "mirror" }}
      />
      <motion.div
        className="absolute rounded-full w-96 h-96 bg-amber-400 mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"
        initial={{ scale: 0 }}
        animate={{ scale: 1.2, rotate: -360 }}
        transition={{ duration: 25, repeat: Infinity, repeatType: "mirror" }}
      />

      {/* Hero Content */}
      <motion.div
        className="relative z-10 px-6 text-center"
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2 }}
      >
        <h1 className="mb-6 text-5xl font-extrabold text-red-600 md:text-6xl">
          Catch Them All!
        </h1>
        <p className="max-w-2xl mx-auto mb-8 text-lg text-gray-700 md:text-xl">
          Welcome to Pokamon World — discover, collect, and battle your favorite Pokémon in style!
        </p>

        <div className="flex flex-wrap justify-center gap-6">
          <button className="px-6 py-3 font-semibold text-white transition bg-red-600 rounded-xl hover:bg-red-700">
            Start Adventure
          </button>
          <button className="px-6 py-3 font-semibold text-white transition bg-amber-400 rounded-xl hover:bg-amber-500">
            Watch Video
          </button>
        </div>
      </motion.div>
    </section>
  );
}
