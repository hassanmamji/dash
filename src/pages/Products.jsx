import React from "react";
import { useNavigate } from "react-router-dom";

const Products = () => {
  const navigate = useNavigate();

  const products = [
    {
      id: 1,
      name: "iPhone 15 Pro",
      image: "https://www.electrogas.pk/cdn/shop/files/Apple-Iphone-15-Pro-2_16d6a63b-67f1-4f94-8045-f2a41ccc0dfe.jpg?v=1725295366&width=533",
      price: "$999",
      description: "Apple's flagship phone with A17 chip and titanium body.",
    },
    {
      id: 2,
      name: "Samsung Galaxy S24",
      image: "https://images.samsung.com/is/image/samsung/assets/ph/smartphones/galaxy-s24/buy/S24-Color-Onyx_Black_MO_0527_final.jpg?imbypass=true",
      price: "$899",
      description: "Samsung’s latest smartphone with AI features and best display.",
    },
    {
      id: 3,
      name: "Google Pixel 9",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS8GJ58FElaHbz4CEu-H1jq7WJ_y0A92fDcVg&s",
      price: "$799",
      description: "Google’s pure Android experience with an excellent camera.",
    },
    {
      id: 4,
      name: "OnePlus 12",
      image: "https://www.mytrendyphone.co.uk/images/OnePlus-12-512GB-Silky-Black-6921815625957-07032024-03-p.webp",
      price: "$749",
      description: "Flagship killer with Snapdragon 8 Gen 3 and fast charging.",
    },
    {
      id: 5,
      name: "Xiaomi 14 Ultra",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTt3ilIc9bKRzr8MdmpN82U787mnCNlLz_AMA&s",
      price: "$699",
      description: "High-end Xiaomi device with Leica camera system.",
    },
    {
      id: 6,
      name: "Vivo X100 Pro",
      image: "https://www.notebookcheck-cn.com/uploads/tx_nbc2/Vivo_X100_Pro.JPG",
      price: "$699",
      description: "Premium camera performance with Zeiss optics.",
    },
    {
      id: 7,
      name: "Oppo Find X7",
      image: "https://supermobile.pk/wp-content/uploads/2024/04/A-38.jpg",
      price: "$699",
      description: "Powerful camera setup and elegant curved design.",
    },
    {
      id: 8,
      name: "Realme GT 6",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ0nN9_viWWIG47QNimOdZtcNdIwXp3DZTT7A&s",
      price: "$499",
      description: "Mid-range beast with Snapdragon 8s Gen 3 performance.",
    },
    {
      id: 9,
      name: "Infinix Zero Ultra",
      image: "https://www.finetmobile.com/wp-content/uploads/2023/04/1-42.jpg",
      price: "$399",
      description: "Great value with 200MP camera and 180W charging.",
    },
    {
      id: 10,
      name: "Tecno Phantom X2",
      image: "https://spec.pk/wp-content/uploads/2023/02/Tecno-Phantom-X2-Pro.jpg",
      price: "$449",
      description: "Stylish phone with strong performance for its price.",
    },
  ];

  return (
    <div style={{ padding: "20px" }}>
      <h2 style={{ textAlign: "center", marginBottom: "20px" }}>Products List</h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
          gap: "20px",
        }}
      >
        {products.map((product) => (
          <div
            key={product.id}
            style={{
              border: "1px solid #ddd",
              borderRadius: "10px",
              boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
              padding: "15px",
              textAlign: "center",
              backgroundColor: "#fff",
            }}
          >
            <img
              src={product.image}
              alt={product.name}
              style={{ width: "100%", height: "200px", objectFit: "contain" }}
            />
            <h3>{product.name}</h3>
            <p style={{ color: "gray" }}>{product.price}</p>
            <button
              onClick={() =>
                navigate(`/products/${product.id}`, { state: product })
              }
              style={{
                padding: "8px 15px",
                background: "#007bff",
                color: "#fff",
                border: "none",
                borderRadius: "5px",
                cursor: "pointer",
              }}
            >
              View Details
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Products;


