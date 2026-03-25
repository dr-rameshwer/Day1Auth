import "../styles.css";

import api from "../api/axios";
import toast from "react-hot-toast";
import { useNavigate } from "react-router";
import { useState } from "react";

function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  async function handleSignup(e: React.FormEvent) {
    e.preventDefault();

    try {
      await api.post("/auth/register", { name, email, password });

      toast.success("Signup successful");

      navigate("/");
    } catch (err: any) {
      toast.error("Signup failed");
    }
  }

  return (
    <div className="container">
      <h2>Signup</h2>

      <form onSubmit={handleSignup}>
        <input placeholder="Name" onChange={(e) => setName(e.target.value)} />

        <input placeholder="Email" onChange={(e) => setEmail(e.target.value)} />

        <input
          type="password"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button>Signup</button>
      </form>

      <p className="link" onClick={() => navigate("/")}>
        Already have account? Login
      </p>
    </div>
  );
}

export default Signup;
