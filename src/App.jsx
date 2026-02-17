import { useState } from "react";
import "./App.css";
import Signup from "./Signup";
import Login from "./Login";
import Navbar from "./Navbar";
import { BrowserRouter, Routes, Route } from "react-router-dom";

function Home() {
  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold">Welcome Home!</h1>
      <p>This is the home page.</p>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
