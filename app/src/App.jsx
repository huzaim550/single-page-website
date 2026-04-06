import { useState } from "react";
import img1 from "./assets/bangles.jpg";
import "./App.css";

function App() {
  const images = [
    img1,
    "https://via.placeholder.com/400x400?text=Image+2",
    "https://via.placeholder.com/400x400?text=Image+3"
  ];

  const [selectedImage, setSelectedImage] = useState(images[0]);
  const [selectedSize, setSelectedSize] = useState("M");
  const [selectedColor, setSelectedColor] = useState("Gold");

  return (
    <>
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
            <span className="current">Rs. 2,999</span>
            <span className="old">Rs. 4,000</span>
          </div>

          {/* DESKTOP BUTTONS */}
          <div className="buttons desktop-only">
            <button className="buy">Buy Now</button>
            <button className="cart">Add to Cart</button>
          </div>

        </div>
      </div>

      {/* MOBILE STICKY BUTTONS */}
      <div className="buttons sticky-mobile">
        <button className="buy">Buy Now</button>
        <button className="cart">Add to Cart</button>
      </div>
    </>
  );
}

export default App;