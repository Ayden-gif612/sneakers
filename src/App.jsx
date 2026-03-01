import { useState } from "react";
import Navbar from "./components/Navbar";
import Product from "./components/Product";
import "./App.css";

function App() {
  const [cartCount, setCartCount] = useState(0);
  const [cartOpen, setCartOpen] = useState(false);

  return (
    <>
      <Navbar
        cartCount={cartCount}
        cartOpen={cartOpen}
        setCartOpen={setCartOpen}
      />

      <Product setCartCount={setCartCount} />
    </>
  );
}

export default App;
