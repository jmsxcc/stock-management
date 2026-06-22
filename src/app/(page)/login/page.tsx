"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const [errors, setErrors] = useState({
    username: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);

  const validate = () => {
    const newErrors = {
      username: "",
      password: "",
    };

    let isValid = true;

    if (!username) {
      newErrors.username = "Username is required";
      isValid = false;
    }

    if (!password) {
      newErrors.password = "Password is required";
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleLogin = async () => {
    if (!validate()) return;

    setLoading(true);

    const res = await fetch("/api/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password }),
    });

    const data = await res.json();

    setLoading(false);

    if (!res.ok) {
      setErrors((prev) => ({
        ...prev,
        password: data.message || "Login failed",
      }));
      return;
    }

    window.location.href = "/";
  };

  return (
    <div className="h-screen flex items-center justify-center">
      <div className="w-[400px] bg-white shadow-lg rounded-lg p-4 text-gray-500">
        <h1 className="text-2xl font-bold text-left mb-6 text-gray-500">
          Login
        </h1>

        <div className="mb-4">
          <span className="text-sm text-gray-500">Username</span>
          <input
            className="w-full border p-2 rounded-lg text-gray-500 focus:ring-2 focus:ring-blue-400"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
          {errors.username && (
            <p className="text-red-500 text-sm mt-1 mb-2">{errors.username}</p>
          )}
        </div>

        <div className="mb-4">
          <span className="text-sm text-gray-500 mb-2">Password</span>
          <input
            type="password"
            className="w-full border p-2 rounded-lg text-gray-500 mt-3 focus:ring-2 focus:ring-blue-400"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          {errors.password && (
            <p className="text-red-500 text-sm mt-1 mb-4">{errors.password}</p>
          )}
        </div>

        <button
          onClick={handleLogin}
          disabled={loading}
          className="bg-blue-600 text-white px-4 py-2 w-full rounded-lg shadow cursor-pointer"
        >
          {loading ? "Loading..." : "Login"}
        </button>
      </div>
    </div>
  );
}
