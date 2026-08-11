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

    try {
      const res = await fetch("/api/signup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          buyerId,
          username,
          password,
        }),
      });

      if (!res.ok) {
        const data = await res.json();

        setErrors((prev) => ({
          ...prev,
          username: data.message || "Signup failed",
        }));

        return;
      }

      router.push("/login");
    } catch {
      setErrors((prev) => ({
        ...prev,
        username: "Something went wrong",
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
          Sign Up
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

        <div className="mb-5">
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

        <div className="mb-6">
          <label className="block text-sm mb-2 text-gray-500 dark:text-gray-400">
            Buyer ID
          </label>

          <select
            value={buyerId}
            onChange={(e) => setBuyerId(e.target.value)}
            className="
              w-full
              border border-gray-300 dark:border-gray-700
              bg-white dark:bg-gray-800
              text-gray-800 dark:text-gray-100
              p-3
              rounded-lg
              outline-none
              focus:ring-2 focus:ring-blue-400
            "
          >
            <option value="">Select</option>
            <option value="B51">B51</option>
            <option value="B52">B52</option>
          </select>

          {errors.buyerId && (
            <p className="text-red-500 text-sm mt-1">{errors.buyerId}</p>
          )}
        </div>

        <button
          onClick={handleSignup}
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
          {loading ? "Loading..." : "Sign Up"}
        </button>
      </div>
    </div>
  );
}
