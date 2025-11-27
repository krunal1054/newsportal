import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Profile from './pages/Profile';
import Saved from './pages/Saved';
import ProtectedRoute from './components/ProtectedRoute';

// ❗ IMPORTANT
import { useDispatch } from 'react-redux';

// ⭐ ADD THIS
import FullNews from './pages/FullNews';

import { fetchLatestNews } from './features/news/newsSlice';

export default function App(){
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchLatestNews());
  }, [dispatch]);

  return (
    <BrowserRouter>
      <div className="min-h-screen">
        <Header />
        <main className="container mx-auto px-4 py-6">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            <Route 
              path="/saved" 
              element={<ProtectedRoute><Saved /></ProtectedRoute>} 
            />
            <Route 
              path="/profile" 
              element={<ProtectedRoute><Profile /></ProtectedRoute>} 
            />

            {/* ⭐⭐ ADD THIS — Read More Page */}
            <Route path="/news/:id" element={<FullNews />} />

          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}
