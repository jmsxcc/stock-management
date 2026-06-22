"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function SignupPage() {
  const router = useRouter();

  const [buyerId, setBuyerId] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const [errors, setErrors] = useState({
    buyerId: "",
    username: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);

  const validate = () => {
    const newErrors = {
      buyerId: "",
      username: "",
      password: "",
    };

    let isValid = true;

    if (!buyerId) {
      newErrors.buyerId = "Buyer ID is required";
      isValid = false;
    }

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

  const handleSignup = async () => {
    if (!validate()) return;

    setLoading(true);

    const res = await fetch("/api/signup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ buyerId, username, password }),
    });

    setLoading(false);

    if (!res.ok) {
      const data = await res.json();
      setErrors((prev) => ({
        ...prev,
        username: data.message || "Signup failed",
      }));
      return;
    }

    router.push("/login");
  };

  return (
    <div className="h-screen flex items-center justify-center">
      <div className="w-[400px] bg-white shadow-lg rounded-lg p-4 text-gray-500">
        <h1 className="text-2xl font-bold text-left mb-6 text-gray-500">
          Sign Up
        </h1>

        <div className="mb-4">
          <span className="text-sm text-gray-500">Username</span>
          <input
            className="w-full border p-2 rounded-lg text-gray-500 mt-3"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
          {errors.username && (
            <p className="text-red-500 text-sm mt-1 mb-2">{errors.username}</p>
          )}
        </div>

        <div className="mb-4">
          <span className="text-sm text-gray-500">Password</span>
          <input
            type="password"
            className="w-full border p-2 rounded-lg text-gray-500 mt-3"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          {errors.password && (
            <p className="text-red-500 text-sm mt-1 mb-4">{errors.password}</p>
          )}
        </div>

        <div className="mb-4">
          <span className="text-sm text-gray-500">Buyer ID</span>
          <select
            value={buyerId}
            onChange={(e) => setBuyerId(e.target.value)}
            className="w-full border p-2 rounded-lg text-gray-500 focus:ring-2 focus:ring-blue-400"
          >
            <option value="">Select</option>
            <option value="B51">B51</option>
            <option value="B52">B52</option>
          </select>
          {errors.buyerId && (
            <p className="text-red-500 text-sm mt-1 mb-2">{errors.buyerId}</p>
          )}
        </div>

        <button
          onClick={handleSignup}
          disabled={loading}
          className="bg-blue-600 text-white px-4 py-2 w-full rounded-lg shadow cursor-pointer"
        >
          {loading ? "Loading..." : "Sign Up"}
        </button>
      </div>
    </div>
  );
}
