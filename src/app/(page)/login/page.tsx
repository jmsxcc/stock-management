"use client";

import { useState } from "react";

export default function LoginPage() {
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

    try {
      const res = await fetch("/api/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username,
          password,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setErrors((prev) => ({
          ...prev,
          password: data.message || "Login failed",
        }));
        return;
      }

      window.location.href = "/";
    } catch {
      setErrors((prev) => ({
        ...prev,
        password: "Something went wrong",
      }));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full flex items-center justify-center py-6 sm:py-10">
      <div
        className="
          w-full max-w-md
          bg-white dark:bg-gray-900
          border border-gray-200 dark:border-gray-800
          shadow-lg
          rounded-xl
          p-5 sm:p-8
        "
      >
        <h1 className="text-2xl sm:text-3xl font-bold mb-6 text-gray-800 dark:text-gray-100">
          Login
        </h1>

        <div className="mb-5">
          <label className="block text-sm mb-2 text-gray-500 dark:text-gray-400">
            Username
          </label>

          <input
            className="
              w-full
              border border-gray-300 dark:border-gray-700
              bg-white dark:bg-gray-800
              text-gray-800 dark:text-gray-100
              placeholder-gray-400
              p-3
              rounded-lg
              outline-none
              focus:ring-2 focus:ring-blue-400
            "
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />

          {errors.username && (
            <p className="text-red-500 text-sm mt-1">{errors.username}</p>
          )}
        </div>

        <div className="mb-6">
          <label className="block text-sm mb-2 text-gray-500 dark:text-gray-400">
            Password
          </label>

          <input
            type="password"
            className="
              w-full
              border border-gray-300 dark:border-gray-700
              bg-white dark:bg-gray-800
              text-gray-800 dark:text-gray-100
              placeholder-gray-400
              p-3
              rounded-lg
              outline-none
              focus:ring-2 focus:ring-blue-400
            "
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          {errors.password && (
            <p className="text-red-500 text-sm mt-1">{errors.password}</p>
          )}
        </div>

        <button
          onClick={handleLogin}
          disabled={loading}
          className="
            bg-blue-600 hover:bg-blue-700
            disabled:bg-blue-400
            text-white
            px-4 py-3
            w-full
            rounded-lg
            shadow
            cursor-pointer
            transition
          "
        >
          {loading ? "Loading..." : "Login"}
        </button>
      </div>
    </div>
  );
}
