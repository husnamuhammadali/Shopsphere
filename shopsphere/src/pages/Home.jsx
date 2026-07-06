import { Link } from "react-router-dom";

function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section
        style={{
          background: "linear-gradient(135deg, #4F46E5, #06B6D4)",
          color: "white",
          textAlign: "center",
          padding: "100px 20px",
        }}
      >
        <h1 style={{ fontSize: "55px", marginBottom: "20px" }}>
          Welcome to ShopSphere 🛍️
        </h1>

        <p
          style={{
            fontSize: "20px",
            maxWidth: "700px",
            margin: "0 auto 30px",
          }}
        >
          Discover the latest electronics, fashion, accessories, and much more
          at the best prices.
        </p>

        <Link to="/products">
          <button
            style={{
              padding: "15px 35px",
              fontSize: "18px",
              border: "none",
              borderRadius: "8px",
              background: "#fff",
              color: "#4F46E5",
              cursor: "pointer",
              fontWeight: "bold",
            }}
          >
            Shop Now
          </button>
        </Link>
      </section>

      {/* Features */}
      <section
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "30px",
          flexWrap: "wrap",
          padding: "60px 20px",
        }}
      >
        <div style={cardStyle}>
          <h2>🚚</h2>
          <h3>Free Delivery</h3>
          <p>Fast and reliable delivery on selected orders.</p>
        </div>

        <div style={cardStyle}>
          <h2>💳</h2>
          <h3>Secure Payment</h3>
          <p>Safe and secure payment methods for every purchase.</p>
        </div>

        <div style={cardStyle}>
          <h2>⭐</h2>
          <h3>Top Quality</h3>
          <p>Carefully selected products from trusted brands.</p>
        </div>
      </section>

      {/* Featured Categories */}
      <section style={{ padding: "20px 40px 60px" }}>
        <h2 style={{ textAlign: "center", marginBottom: "30px" }}>
          Featured Categories
        </h2>

        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "20px",
            flexWrap: "wrap",
          }}
        >
          <div style={categoryStyle}>💻 Electronics</div>
          <div style={categoryStyle}>📱 Smartphones</div>
          <div style={categoryStyle}>🎧 Accessories</div>
          <div style={categoryStyle}>⌚ Smart Watches</div>
        </div>
      </section>
    </div>
  );
}

const cardStyle = {
  width: "250px",
  background: "#fff",
  padding: "25px",
  borderRadius: "12px",
  boxShadow: "0 5px 15px rgba(0,0,0,0.1)",
  textAlign: "center",
};

const categoryStyle = {
  width: "220px",
  padding: "25px",
  background: "#f5f5f5",
  borderRadius: "12px",
  textAlign: "center",
  fontSize: "20px",
  fontWeight: "bold",
  cursor: "pointer",
};

export default Home;