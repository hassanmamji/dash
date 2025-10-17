import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav
      style={{
        background: "#282c34",
        padding: "15px",
        display: "flex",
        justifyContent: "center",
        gap: "20px",
      }}
    >
      <Link to="/" style={{ color: "#fff", textDecoration: "none" }}>
        Dashboard
      </Link>
      <Link to="/products" style={{ color: "#fff", textDecoration: "none" }}>
        Products
      </Link>
      <Link to="/users" style={{ color: "#fff", textDecoration: "none" }}>
        Users
      </Link>
      <Link to="/github" style={{ color: "#fff", textDecoration: "none" }}>
        GitHub Finder
      </Link>
    </nav>
  );
}
