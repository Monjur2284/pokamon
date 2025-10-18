import React, { useState } from "react";

// Hooks
import useCart from "./hooks/useCart";

// Components
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Products from "./components/Products";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import CartModal from "./components/CartModal";
import CheckoutModal from "./components/CheckoutModal";

export default function App() {
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);

  // Cart hook
  const cartHook = useCart();
  const { itemCount } = cartHook;

  return (
    <div className="min-h-screen font-sans bg-yellow-50">
      {/* Navbar */}
      <Navbar setCartOpen={setCartOpen} itemCount={itemCount} />

      {/* Hero */}
      <section id="home">
        <Hero />
      </section>

      {/* About */}
      <About />

      {/* Products */}
      <Products setCheckoutOpen={setCheckoutOpen} cartHook={cartHook} />

      {/* Contact */}
      <Contact />

      {/* Footer */}
      <Footer />

      {/* Cart Modal */}
      <CartModal
        open={cartOpen}
        setOpen={setCartOpen}
        setCheckoutOpen={setCheckoutOpen}
        cartHook={cartHook}
      />
<CartModal
  open={cartOpen}
  setOpen={setCartOpen}
  setCheckoutOpen={setCheckoutOpen}
  cartHook={cartHook}
/>

<CheckoutModal
  open={checkoutOpen}
  setOpen={setCheckoutOpen}
  cartHook={cartHook}
/>
      {/* Checkout Modal */}
      <CheckoutModal open={checkoutOpen} setOpen={setCheckoutOpen} cartHook={cartHook} />
    </div>
  );
}
