import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const { login } = useAuth();

  const onSubmit = (e) => {
    e.preventDefault();
    const res = login({ username, password });
    if (!res.success) {
      setError(res.message);
    } else {
      navigate("/dashboard");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow">
       <h1 className="text-2xl font-semibold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
  Contracts Dashboard — Login
</h1>
        <form onSubmit={onSubmit} className="space-y-4">
          <div>
            <label className="block text-sm">Username</label>
            <input
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full mt-1 p-2 border rounded"
              placeholder="enter your email"
              required
            />
          </div>
          <div>
            <label className="block text-sm">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full mt-1 p-2 border rounded"
              placeholder="enter your password"
              required
            />
          </div>

          {error && <div className="text-red-600">{error}</div>}

          <button className="w-full py-2 bg-blue-600 text-white rounded" type="submit">
            Login
          </button>
          
        </form>
      </div>
    </div>
  );
}
