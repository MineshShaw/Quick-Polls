"use client";

import React, { useState } from "react";
import Link from "next/link";

export default function AuthPage() {
  const [isLogin, setIsLogin] = useState(true);
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex flex-col justify-center items-center px-4">
      <div className="bg-white rounded-3xl shadow-lg p-8 w-full max-w-md text-center">
        <h1 className="text-3xl font-bold text-indigo-700 mb-2">
          {isLogin ? "Login" : "Sign Up"}
        </h1>
        <p className="text-gray-500 mb-6">
          {isLogin
            ? "Welcome back! Log in to continue."
            : "Create your account to get started."}
        </p>
        <form
          className="flex flex-col gap-4"
          onSubmit={(e) => {
            e.preventDefault();
            // Handle login or signup logic here
          }}
        >
          {!isLogin && (
            <input
              type="text"
              placeholder="Username"
              className="px-4 py-3 border rounded-lg"
              required
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
          )}
          <input
            type="email"
            placeholder="Email"
            className="px-4 py-3 border rounded-lg"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <input
            type="password"
            placeholder="Password"
            className="px-4 py-3 border rounded-lg"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <button
            type="submit"
            className="w-full py-3 mt-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-lg transition"
          >
            {isLogin ? "Login" : "Sign Up"}
          </button>
        </form>
        <div className="mt-6">
          {isLogin ? (
            <span className="text-gray-600">
              Don&apos;t have an account?
              <button
                className="text-indigo-600 font-semibold ml-2 hover:underline"
                onClick={() => setIsLogin(false)}
              >
                Sign Up
              </button>
            </span>
          ) : (
            <span className="text-gray-600">
              Already have an account?
              <button
                className="text-indigo-600 font-semibold ml-2 hover:underline"
                onClick={() => setIsLogin(true)}
              >
                Login
              </button>
            </span>
          )}
        </div>
      </div>
      <Link
        href="/"
        className="mt-6 text-indigo-500 font-medium hover:underline"
      >
        ← Back to Home
      </Link>
    </div>
  );
}
