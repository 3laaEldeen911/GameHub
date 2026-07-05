import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import LoginPage from "./pages/loginPage";
import RegisterPage from "./pages/registerPage";
 
export default function App() {
  const handleLogin = (data) => {
    console.log("login data:", data);
    // مكان استدعاء الـ API بتاع تسجيل الدخول
  };
 
  const handleRegister = (data) => {
    console.log("register data:", data);
    // مكان استدعاء الـ API بتاع إنشاء الحساب
  };
 
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="/login" element={<LoginPage onSubmit={handleLogin} />} />
      <Route
        path="/register"
        element={<RegisterPage onSubmit={handleRegister} />}
      />
    </Routes>
  );
}
 