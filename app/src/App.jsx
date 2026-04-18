import { useState } from "react";
import img1 from "./assets/bangles.jpg";
import "./App.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCartArrowDown } from "@fortawesome/free-solid-svg-icons";
import { Routes, Route, useNavigate } from "react-router-dom";
import Checkout from "./Checkout";

function App() {
  const images = [
    img1,
    "https://via.placeholder.com/400x400?text=Image+2",
    "https://via.placeholder.com/400x400?text=Image+3"
  ];
const navigate = useNavigate();
const [selectedImage, setSelectedImage] = useState(images[0]);
const [selectedSize, setSelectedSize] = useState("M");
const [selectedColor, setSelectedColor] = useState("Gold");
const [cart, setCart] = useState([]);
const [showCart, setShowCart] = useState(false);

// ✅ Move product here — outside handleAddToCart
const product = {
  name: "Elegant Bangles Set",
  price: 299,
  size: selectedSize,
  color: selectedColor,
  image: selectedImage,
};

const handleAddToCart = () => {
  // ✅ No need to redefine product here, just use it directly
  setCart((prevCart) => {
    const existing = prevCart.find(
      (item) => item.name === product.name && item.size === product.size && item.color === product.color
    );
    if (existing) {
      return prevCart.map((item) =>
        item.name === product.name && item.size === product.size && item.color === product.color
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );
    }
    return [...prevCart, { ...product, quantity: 1 }];
  });
};

const handleCheckout = () => {
    navigate("/checkout", { state: { cart } }); // ✅ pass cart as state
  };

  return (
    <Routes>
      <Route path="/" element={
          <>
    <div className="cart-header button">
  <h2 className="store-title">Humna Jewels</h2>

   <div className="cart-icon" onClick={()=> setShowCart(true)}>
    <FontAwesomeIcon icon={faCartArrowDown} />
   <span>{cart.reduce((sum, item) => sum + item.quantity, 0)}</span>
  </div>
</div> <hr />
{showCart && (
  <div className="cart-panel">
    <div className="cart-top">
      <div style={{ display: "flex", alignItems: "center" }}>
        <h3>Your Cart</h3>
        <span className="cart-badge">{cart.reduce((s, i) => s + i.quantity, 0)} items</span>
      </div>
      <button className="cart-close-btn" onClick={() => setShowCart(false)}>✕</button>
    </div>

    <div className="cart-items">
      {cart.length === 0 ? (
        <div className="cart-empty">
          <p>Your cart is empty</p>
        </div>
      ) : (
        cart.map((item, index) => (
          <div key={index} className="cart-item">
            <img src={item.image} alt="" />
            <div className="cart-item-info">
              <span className="cart-item-name">{item.name}</span>
              <span className="cart-item-meta">{item.size} · {item.color}</span>
              <span className="cart-item-price">Rs. {item.price.toLocaleString()}</span>
              <div className="qty-controls">
                <button onClick={() => setCart(prev =>
                  prev.map((i, idx) => idx === index ? { ...i, quantity: i.quantity - 1 } : i)
                      .filter(i => i.quantity > 0)
                )}>−</button>
                <span>{item.quantity}</span>
                <button onClick={() => setCart(prev =>
                  prev.map((i, idx) => idx === index ? { ...i, quantity: i.quantity + 1 } : i)
                )}>+</button>
              </div>
            </div>
          </div>
        ))
      )}
    </div>

    {cart.length > 0 && (
      <div className="cart-footer">
        <div className="cart-subtotal">
          <span>Subtotal ({cart.reduce((s, i) => s + i.quantity, 0)} items)</span>
          <span>Rs. {cart.reduce((s, i) => s + i.price * i.quantity, 0).toLocaleString()}</span>
        </div>
        <button className="checkout-btn"  onClick={handleCheckout}>Proceed to Checkout</button>
      </div>
    )}
  </div>
)}
    
      <div className="product-page">
        
        {/* IMAGE SECTION */}
        <div className="image-section">
          <img src={selectedImage} alt="Product" className="main-image" />

          <div className="thumbnails">
            {images.map((img, i) => (
              <img
                key={i}
                src={img}
                alt=""
                onClick={() => setSelectedImage(img)}
                className={selectedImage === img ? "active" : ""}
              />
            ))}
          </div>
        </div>

        {/* INFO SECTION */}
        <div className="info-section">
          <h1 className="title">Elegant Bangles Set</h1>
          <p className="description">
            Premium quality bangles crafted with a minimal and elegant design.
            Perfect for daily wear and special occasions.
          </p>

          <div className="reviews">
            ★★★★★ <span>(124 reviews)</span>
          </div>

          {/* VARIANTS */}
          <div className="variants">
            <div>
              <p className="variant-title">Size</p>
              <div className="options">
                {["S", "M", "L"].map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={selectedSize === size ? "active" : ""}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="variant-title">Color</p>
              <div className="options">
                {["Gold", "Silver"].map((color) => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className={selectedColor === color ? "active" : ""}
                  >
                    {color}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* PRICE */}
          <div className="price">
            <span className="current">Rs.{product.price} </span>
            <span className="old">Rs. 500</span>
          </div>

          {/* DESKTOP BUTTONS */}
          <div className="buttons desktop-only">
            <button className="buy">Buy Now</button>
            <button className="cart" onClick={handleAddToCart}>Add to Cart</button>
          </div>

        </div>
      </div>

      {/* MOBILE STICKY BUTTONS */}
      <div className="buttons sticky-mobile">
        <button className="buy">Buy Now</button>
        <button className="cart" onClick={handleAddToCart}>Add to Cart</button>
      </div>
    </>
      } />
      <Route path="/checkout" element={<Checkout />} />
    </Routes>
  
  );
}

export default App;