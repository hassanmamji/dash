import { Link } from "react-router-dom";

const users = [
  { id: 1, name: "Ahsan Mlik", role: "Admin" },
  { id: 2, name: "Ali Khan", role: "Editor" },
  { id: 3, name: "Sara Malik", role: "User" },
];

export default function Users() {
  return (
    <div>
      <h2>Users</h2>
      {users.map((user) => (
        <div key={user.id}>
          <Link to={`/users/${user.id}`}>
            <h3>{user.name} ({user.role})</h3>
          </Link>
        </div>
      ))}
    </div>
  );
}
