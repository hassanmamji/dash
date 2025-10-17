import { useParams } from "react-router-dom";

const users = [
  { id: 1, name: "Hassan Mamji", role: "Admin", email: "hassan@example.com" },
  { id: 2, name: "Ali Khan", role: "Editor", email: "ali@example.com" },
  { id: 3, name: "Sara Malik", role: "User", email: "sara@example.com" },
];

export default function UserDetail() {
  const { id } = useParams();
  const user = users.find((u) => u.id === Number(id));

  return (
    <div>
      {user ? (
        <>
          <h2>{user.name}</h2>
          <p>Role: {user.role}</p>
          <p>Email: {user.email}</p>
        </>
      ) : (
        <p>User not found!</p>
      )}
    </div>
  );
}
