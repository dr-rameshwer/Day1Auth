import "../styles.css";

import { useEffect, useState } from "react";

import api from "../api/axios";
import toast from "react-hot-toast";
import { useAuthStore } from "../store/authStore";
import { useNavigate } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const setToken = useAuthStore((s) => s.setToken);
  const token = useAuthStore((s) => s.token);

  const navigate = useNavigate();

  // auto redirect if already logged in
  useEffect(() => {
    if (token) navigate("/home");
  }, []);

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();

    try {
      const res = await api.post("/auth/login", { email, password });

      setToken(res.data.token);

      toast.success("Login successful");

      navigate("/home");
    } catch (err: any) {
      toast.error("Login failed");
    }
  }

  return (
    <div className="container">
      <h2>Login</h2>

      <form onSubmit={handleLogin}>
        <input placeholder="Email" onChange={(e) => setEmail(e.target.value)} />

        <input
          type="password"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button>Login</button>
      </form>

      <p className="link" onClick={() => navigate("/signup")}>
        Create account
      </p>
    </div>
  );
}

export default Login;
