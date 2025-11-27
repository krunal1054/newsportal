import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { loginSuccess } from '../features/auth/authSlice';
import { useNavigate } from 'react-router-dom';

export default function Login(){
  const [form, setForm] = useState({ email:'', password:'' });
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const submit = e => { e.preventDefault(); dispatch(loginSuccess({ name:'User', email: form.email })); navigate('/'); };
  return (
    <div className="max-w-md mx-auto card p-6 rounded shadow">
      <h2 className="text-xl font-bold mb-4">Login</h2>
      <form onSubmit={submit} className="space-y-3">
        <input required value={form.email} onChange={e=>setForm({...form, email:e.target.value})} placeholder="Email" className="w-full border p-2 rounded" />
        <input required value={form.password} onChange={e=>setForm({...form, password:e.target.value})} placeholder="Password" type="password" className="w-full border p-2 rounded" />
        <button className="w-full btn-primary py-2 rounded">Login</button>
      </form>
    </div>
  );
}
