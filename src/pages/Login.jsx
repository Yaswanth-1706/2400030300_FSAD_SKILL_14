import { useState } from "react";
import { useAuth } from "../auth/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Login() {

  const [form, setForm] = useState({
    username: "",
    password: ""
  });

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    await login(form);
    navigate("/home");
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Login</h2>

      <input name="username" placeholder="Username"
        onChange={(e) => setForm({ ...form, username: e.target.value })} />

      <input type="password" name="password" placeholder="Password"
        onChange={(e) => setForm({ ...form, password: e.target.value })} />

      <button>Login</button>
    </form>
  );
}