import { Link } from "react-router-dom";
import "../styles/Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-section">
          <h2>🛍 ShopSphere</h2>
          <p>
            Your one-stop online shopping destination for electronics,
            smartphones, accessories, and much more.
          </p>
        </div>

        <div className="footer-section">
          <h3>Quick Links</h3>

          <Link to="/">Home</Link>
          <Link to="/products">Products</Link>
          <Link to="/cart">Cart</Link>
          <Link to="/login">Login</Link>
        </div>

        <div className="footer-section">
          <h3>Contact</h3>

          <p>📧 support@shopsphere.com</p>
          <p>📞 +92 300 1234567</p>
          <p>📍 Islamabad, Pakistan</p>
        </div>

      </div>

      <hr />

      <p className="copyright">
        © 2026 ShopSphere.HUSNA All Rights Reserved.
      </p>
    </footer>
  );
}

export default Footer;