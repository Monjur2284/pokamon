import React from "react";

type Props = { setCartOpen: (v: boolean) => void; itemCount: number };

export default function Navbar({ setCartOpen, itemCount }: Props) {
  return (
    <header className="sticky top-0 z-30 flex items-center justify-between p-6 bg-yellow-300 shadow-md">
      <h1 className="text-3xl font-extrabold text-red-600">Pokamon World</h1>
      <nav className="flex items-center gap-6">
        <a href="#home" className="font-semibold hover:text-red-600">Home</a>
        <a href="#about" className="font-semibold hover:text-red-600">About</a>
        <a href="#products" className="font-semibold hover:text-red-600">Products</a>
        <a href="#contact" className="font-semibold hover:text-red-600">Contact</a>

        <button
          onClick={() => setCartOpen(true)}
          className="relative flex items-center gap-2 px-3 py-2 bg-white rounded-full shadow-sm hover:shadow-lg"
        >
          <svg className="w-6 h-6 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4" />
            <circle cx="10" cy="20" r="1" />
            <circle cx="18" cy="20" r="1" />
          </svg>
          {itemCount > 0 && (
            <span className="absolute inline-flex items-center justify-center px-2 py-1 text-xs font-bold text-white bg-red-600 rounded-full -top-2 -right-2">{itemCount}</span>
          )}
        </button>
      </nav>
    </header>
  );
}
