import React from "react";
import { useLocation, useParams, useNavigate } from "react-router-dom";

const ProductDetail = () => {
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();

  const product = location.state; // product data from Products page

  // Agar user direct URL se aaye (state missing ho)
  if (!product) {
    return (
      <div style={{ padding: "40px", textAlign: "center" }}>
        <h2>No Product Data Found!</h2>
        <button
          onClick={() => navigate("/products")}
          style={{
            padding: "8px 15px",
            background: "#007bff",
            color: "#fff",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          Go Back
        </button>
      </div>
    );
  }

  return (
    <div style={{ padding: "40px", textAlign: "center" }}>
      <h2>{product.name}</h2>
      <img
        src={product.image}
        alt={product.name}
        style={{ width: "300px", height: "300px", objectFit: "contain" }}
      />
      <h3 style={{ color: "gray" }}>{product.price}</h3>
      <p style={{ maxWidth: "600px", margin: "20px auto" }}>
        {product.description}
      </p>
      <button
        onClick={() => navigate("/products")}
        style={{
          padding: "8px 15px",
          background: "#007bff",
          color: "#fff",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer",
        }}
      >
        Back to Products
      </button>
    </div>
  );
};

export default ProductDetail;


// import React from "react";

// const ProductDetail = () => {
//   return (
//     <div style={{ padding: "40px", textAlign: "center" }}>
//       <h2>Product Details Page</h2>
//     </div>
//   );
// };

// export default ProductDetail;
