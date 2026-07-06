import { useParams } from "react-router-dom";

import laptop from "../assets/laptop.jpg";
import phone from "../assets/phone.jpg";
import watch from "../assets/watch.jpg";

function ProductDetails() {
  const { id } = useParams();

  const products = [
    {
      id: 1,
      name: "Gaming Laptop",
      price: 1200,
      image: laptop,
      description:
        "A powerful gaming laptop with a high-speed processor, dedicated graphics card, 16GB RAM, and 512GB SSD. Perfect for gaming, programming, and professional work.",
    },
    {
      id: 2,
      name: "Smartphone",
      price: 800,
      image: phone,
      description:
        "A modern smartphone with a stunning display, excellent camera, long-lasting battery, and fast performance. Ideal for everyday use, photography, and entertainment.",
    },
    {
      id: 3,
      name: "Smart Watch",
      price: 150,
      image: watch,
      description:
        "A stylish smartwatch with fitness tracking, heart-rate monitoring, sleep tracking, and smart notifications. Perfect for a healthy and connected lifestyle.",
    },
  ];

  const product = products.find((item) => item.id === Number(id));

  if (!product) {
    return <h2 style={{ textAlign: "center" }}>Product Not Found</h2>;
  }

  return (
    <div
      style={{
        padding: "40px",
        display: "flex",
        gap: "40px",
        justifyContent: "center",
        alignItems: "center",
        flexWrap: "wrap",
      }}
    >
      <img
        src={product.image}
        alt={product.name}
        style={{
          width: "350px",
          borderRadius: "15px",
          boxShadow: "0 5px 15px rgba(0,0,0,0.2)",
        }}
      />

      <div style={{ maxWidth: "500px" }}>
        <h1>{product.name}</h1>

        <h2 style={{ color: "green" }}>${product.price}</h2>

        <p style={{ color: "#FFC107", fontSize: "20px" }}>
          ⭐⭐⭐⭐⭐ (4.8)
        </p>

        <h3>Description</h3>

        <p
          style={{
            lineHeight: "1.8",
            color: "#555",
          }}
        >
          {product.description}
        </p>

        <button
          style={{
            marginTop: "20px",
            padding: "12px 25px",
            background: "#28a745",
            color: "white",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
            fontSize: "16px",
          }}
        >
          🛒 Add to Cart
        </button>
      </div>
    </div>
  );
}

export default ProductDetails;