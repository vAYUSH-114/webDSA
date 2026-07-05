import React from 'react';
import Navbar from './navbar/navbar.js';
import LoginSignin from './pages/loginSignin.js';
import Dashboard from './pages/dashboard.js';
import { Routes, Route } from 'react-router-dom';

export default function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/login" element={<LoginSignin />} />
      </Routes>
    </>
  );
}
