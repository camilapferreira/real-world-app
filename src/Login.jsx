import React from "react";

export default function Login() {
  return (
    <div className="singup-form">
      <h1 className="p-6">Sing in</h1>
      <a href="/signup" className="p-6">
        Need an account? Sign up.
      </a>
      <form className="flex flex-col gap-4">
        <input
          className="p-2 rounded-md border border-gray-300"
          type="email"
          placeholder="Email"
        />
        <input
          className="p-2 rounded-md border border-gray-300"
          type="password"
          placeholder="Password"
        />
        <button
          className="p-2 rounded-md bg-blue-500 text-white-500"
          type="submit"
        >
          Login
        </button>
      </form>
    </div>
  );
}
