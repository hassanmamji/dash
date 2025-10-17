import { Link, Outlet } from "react-router-dom";

export default function Dashboard() {
  return (
    <div style={{ padding: 20 }}>
      <h1>Dashboard</h1>
      <div style={{ display: "flex", gap: "1rem" }}>
        <Link to="products"><button>Products</button></Link>
        <Link to="users"><button>Users</button></Link>
        <Link to="github"><button>GitHub Finder</button></Link>
      </div>

      <hr />
      <Outlet />
    </div>
  );
}
