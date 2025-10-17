import { useState } from "react";

export default function GithubFinder() {
  const [username, setUsername] = useState("");
  const [userData, setUserData] = useState(null);

  const fetchUser = async () => {
    const res = await fetch(`https://api.github.com/users/${username}`);
    const data = await res.json();
    setUserData(data);
  };

  return (
    <div>
      <h2>GitHub User Finder</h2>
      <input
        type="text"
        placeholder="Enter GitHub username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />
      <button onClick={fetchUser}>Search</button>

      {userData && (
        <div style={{ marginTop: "20px" }}>
          <img src={userData.avatar_url} width="100" alt="avatar" />
          <h3>{userData.name}</h3>
          <p>{userData.bio}</p>
          <a href={userData.html_url} target="_blank">View Profile</a>
        </div>
      )}
    </div>
  );
}
