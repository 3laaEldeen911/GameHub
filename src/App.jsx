import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { CartProvider } from "./context/CartContext";
import LoginPage from "./pages/loginPage";
import RegisterPage from "./pages/registerPage";
import AboutPage from "./pages/AboutPage";
import ShoppingCart from "./pages/ShoppingCart";

export default function App() {
  const handleLogin = (data) => {
    console.log("login data:", data);
    
  };

  const handleRegister = (data) => {
    console.log("register data:", data);
    // مكان استدعاء الـ API بتاع إنشاء الحساب
  };

  return (
    <CartProvider>
      <Routes>
        <Route path="/" element={<Navigate to="/about" replace />} />
        <Route path="/login" element={<LoginPage onSubmit={handleLogin} />} />
        <Route
          path="/register"
          element={<RegisterPage onSubmit={handleRegister} />}
        />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/cart" element={<ShoppingCart />} />
        {/* Placeholder routes – add pages as they are built */}
        <Route path="/browse" element={<Navigate to="/about" replace />} />
        <Route path="/news" element={<Navigate to="/about" replace />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </CartProvider>
  );
}