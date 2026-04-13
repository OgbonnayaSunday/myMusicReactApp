import { useState } from "react";
import axios from "axios";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const login = async (e) => {
    e.preventDefault(); // prevent page reload
    

    try {
      const res = await axios.post(
        "http://localhost:5000/api/login",
        { username, password }
      );

      localStorage.setItem("token", res.data.token);
      alert("Login successful");
    } catch (err) {
      alert("Login failed");
    }
  };

  return (
    <div style={authContainer}>
      <form style={authCard} onSubmit={login}>
        <h2 style={{ textAlign: "center" }}>Login</h2>

        <input
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          style={input}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={input}
        />

        <button type="submit" style={authBtn}>
          Login
        </button>
      </form>
    </div>
  );
}

/* STYLES */

const authContainer = {
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  height: "80vh",
};

const authCard = {
  width: "320px",
  padding: "25px",
  borderRadius: "12px",
  background: "#181818",
  display: "flex",
  flexDirection: "column",
  gap: "15px",
  boxShadow: "0 0 20px rgba(0,0,0,0.5)",
};

const input = {
  padding: "12px",
  borderRadius: "6px",
  border: "none",
  background: "#282828",
  color: "#fff",
  outline: "none",
};

const authBtn = {
  padding: "12px",
  background: "#1db954",
  border: "none",
  borderRadius: "25px",
  color: "#fff",
  fontWeight: "bold",
  cursor: "pointer",
};

