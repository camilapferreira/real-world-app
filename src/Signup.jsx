import React from "react";

export default function Signup() {
  return (
    <div className="singup-form">
      <h1 className="p-6">Sing up</h1>
      <a href="/login" className="p-6">
        Already have an account? Sign in.
      </a>
      <form className="flex flex-col gap-4">
        <input
          className="p-2 rounded-md border border-gray-300"
          type="text"
          placeholder="Name"
        />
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
        <input
          className="p-2 rounded-md border border-gray-300"
          type="password"
          placeholder="Confirm Password"
        />
        <button
          className="p-2 rounded-md bg-blue-500 text-white-500"
          type="submit"
        >
          Sing up
        </button>
      </form>
    </div>
  );
}
