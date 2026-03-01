import { useState } from "react";

import img1 from "../assets/sneakers1.jpg";
import img2 from "../assets/sneakers2.jpg";
import img3 from "../assets/sneakers3.jpg";
import img4 from "../assets/sneakers4.jpg";

function Product({ setCartCount }) {
  const images = [img1, img2, img3, img4];

  const [activeImg, setActiveImg] = useState(images[0]);
  const [count, setCount] = useState(0);

  function addToCart() {
    if (count > 0) {
      setCartCount(prev => prev + count);
      setCount(0);
    }
  }

  return (
    <main className="container">

      {/* ГАЛЕРЕЯ */}
      <div className="gallery">
        <img className="main-img" src={activeImg} alt="sneaker" />

        <div className="thumbs">
          {images.map((img, i) => (
            <img
              key={i}
              src={img}
              alt="thumb"
              onClick={() => setActiveImg(img)}
              className={activeImg === img ? "active" : ""}
            />
          ))}
        </div>
      </div>

      {/* ИНФО */}
      <div className="info">
        <h4 className="company">SNEAKER COMPANY</h4>

        <h1>Fall Limited Edition Sneakers</h1>

        <p className="desc">
          These low-profile sneakers are your perfect casual wear companion.
          Featuring a durable rubber outer sole, they'll withstand everything
          the weather can offer.
        </p>

        <div className="price-box">
          <span className="price">$125.00</span>
          <span className="discount">50%</span>
        </div>

        <div className="old-price">$250.00</div>

        <div className="controls">
          <div className="counter">
            <button onClick={() => setCount(count > 0 ? count - 1 : 0)}>-</button>
            <span>{count}</span>
            <button onClick={() => setCount(count + 1)}>+</button>
          </div>

          <button className="add-btn" onClick={addToCart}>
            Add to cart
          </button>
        </div>
      </div>

    </main>
  );
}

export default Product;
