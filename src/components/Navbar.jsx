import Cart from "./Cart";

function Navbar({ cartCount, cartOpen, setCartOpen }) {
  const menu = ["Collections", "Men", "Women", "About", "Contact"];

  return (
    <header className="navbar">
      <div className="nav-left">
        <h2 className="logo">sneakers</h2>

        <nav className="nav-links">
          {menu.map((item) => (
            <a key={item} href="#">
              {item}
            </a>
          ))}
        </nav>
      </div>

      <div className="nav-right">
        <div
          className="cart-icon"
          onClick={() => setCartOpen(!cartOpen)}
        >
          🛒
          {cartCount > 0 && (
            <span className="badge">{cartCount}</span>
          )}
        </div>

        <img
          src="https://i.pravatar.cc/40"
          className="avatar"
          onClick={() => setCartOpen(!cartOpen)}
        />

        {cartOpen && <Cart cartCount={cartCount} />}
      </div>
    </header>
  );
}

export default Navbar;
