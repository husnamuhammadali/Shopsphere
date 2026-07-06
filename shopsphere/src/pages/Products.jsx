import { Link } from "react-router-dom";

import laptop from "../assets/laptop.jpg";
import phone from "../assets/phone.jpg";
import watch from "../assets/watch.jpg";

import "../styles/Products.css";

function Products({ addToCart }) {
  const products = [
    {
      id: 1,
      name: "Gaming Laptop",
      price: 1200,
      oldPrice: 1400,
      rating: 4.8,
      image: laptop,
    },
    {
      id: 2,
      name: "Smartphone",
      price: 800,
      oldPrice: 950,
      rating: 4.7,
      image: phone,
    },
    {
      id: 3,
      name: "Smart Watch",
      price: 150,
      oldPrice: 200,
      rating: 4.6,
      image: watch,
    },
  ];

  return (
    <div className="products">
      <h1 className="products-title">🛍 Our Products</h1>

      <div className="product-container">
        {products.map((product) => (
          <div key={product.id} className="product-card">
            <div className="discount">
              🔥 20% OFF
            </div>

            <img
              src={product.image}
              alt={product.name}
              className="product-image"
            />

            <div className="product-info">
              <h2>{product.name}</h2>

              <p className="rating">
                ⭐⭐⭐⭐⭐ ({product.rating})
              </p>

              <h3 className="price">
                ${product.price}
                <span className="old-price">
                  ${product.oldPrice}
                </span>
              </h3>

              <div className="buttons">
                <button
                  className="cart-btn"
                  onClick={() => addToCart(product)}
                >
                  🛒 Add to Cart
                </button>

                <Link
                  to={`/product/${product.id}`}
                  style={{ flex: 1 }}
                >
                  <button className="detail-btn">
                    Details
                  </button>
                </Link>
              </div>

              <button className="wishlist-btn">
                ❤️ Add to Wishlist
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Products;