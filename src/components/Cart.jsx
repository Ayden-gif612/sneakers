function Cart({ cartCount }) {
  return (
    <div className="cart-card">
      <h4>Cart</h4>

      {cartCount === 0 ? (
        <p className="empty">Your cart is empty.</p>
      ) : (
        <>
          <div className="cart-item">
            <img src="https://images.unsplash.com/photo-1608231387042-66d1773070a5?q=80&w=200" />

            <div>
              <p>Fall Limited Edition Sneakers</p>
              <p>
                $125.00 x {cartCount} <b>${125 * cartCount}</b>
              </p>
            </div>
          </div>

          <button className="checkout">Checkout</button>
        </>
      )}
    </div>
  );
}

export default Cart;
