import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../features/auth/authSlice';

export default function Header(){
  const auth = useSelector(s=>s.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'light');

  useEffect(()=>{
    document.documentElement.setAttribute('data-theme', theme==='dark'?'dark':'light');
    localStorage.setItem('theme', theme);
  }, [theme]);

  return (
    <header className="bg-white card shadow-sm">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-6">
          <Link to="/" className="text-xl font-bold">NewsPortal</Link>
          <nav className="hidden md:flex gap-4">
            <Link to="/">Home</Link>
            <Link to="/saved">Saved</Link>
          </nav>
        </div>

        <div className="flex items-center gap-3">
          <button onClick={()=>setTheme(theme==='dark'?'light':'dark')} className="px-3 py-1 rounded border">
            {theme==='dark'?'Light':'Dark'}
          </button>

          {!auth.isAuthenticated ? (
            <>
              <Link className="px-3" to="/login">Login</Link>
              <Link className="px-3" to="/register">Register</Link>
            </>
          ) : (
            <>
              <Link to="/profile" className="px-3">Profile</Link>
              <button onClick={()=>{ dispatch(logout()); navigate('/'); }} className="px-3 py-1 rounded btn-primary">Logout</button>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
