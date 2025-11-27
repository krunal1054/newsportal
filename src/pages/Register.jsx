import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { registerSuccess } from '../features/auth/authSlice';
import { useNavigate } from 'react-router-dom';

export default function Register(){
  const [form, setForm] = useState({ name:'', email:'', password:'' });
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const submit = e => { e.preventDefault(); dispatch(registerSuccess({ name: form.name, email: form.email })); navigate('/'); };
  return (
    <div className="max-w-md mx-auto card p-6 rounded shadow">
      <h2 className="text-xl font-bold mb-4">Register</h2>
      <form onSubmit={submit} className="space-y-3">
        <input required value={form.name} onChange={e=>setForm({...form, name:e.target.value})} placeholder="Name" className="w-full border p-2 rounded" />
        <input required value={form.email} onChange={e=>setForm({...form, email:e.target.value})} placeholder="Email" type="email" className="w-full border p-2 rounded" />
        <input required value={form.password} onChange={e=>setForm({...form, password:e.target.value})} placeholder="Password" type="password" className="w-full border p-2 rounded" />
        <button className="w-full btn-primary py-2 rounded">Register</button>
      </form>
    </div>
  );
}
