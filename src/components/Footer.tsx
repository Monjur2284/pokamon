import React from "react";

export default function Footer() {
  return (
    <footer className="px-6 py-8 mt-12 bg-yellow-300">
      <div className="flex flex-col items-center justify-between max-w-6xl gap-6 mx-auto md:flex-row">
        <p className="font-semibold text-gray-800">&copy; {new Date().getFullYear()} Pokamon World. All rights reserved.</p>

        <div className="flex gap-4">
          <a href="#home" className="font-semibold text-gray-800 hover:text-red-600">Home</a>
          <a href="#about" className="font-semibold text-gray-800 hover:text-red-600">About</a>
          <a href="#products" className="font-semibold text-gray-800 hover:text-red-600">Products</a>
          <a href="#contact" className="font-semibold text-gray-800 hover:text-red-600">Contact</a>
        </div>

        <div className="flex gap-4">
          <a href="#" className="text-gray-800 hover:text-red-600">🐦</a>
          <a href="#" className="text-gray-800 hover:text-red-600">📘</a>
          <a href="#" className="text-gray-800 hover:text-red-600">📸</a>
        </div>
      </div>
    </footer>
  );
}
