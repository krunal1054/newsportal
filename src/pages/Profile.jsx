import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { updateProfile } from '../features/auth/authSlice';

export default function Profile(){
  const { user } = useSelector(s=>s.auth);
  const [form, setForm] = useState({ name: user?.name || '', email: user?.email || '' });
  const dispatch = useDispatch();
  const save = e => { e.preventDefault(); dispatch(updateProfile(form)); alert('Saved locally'); };
  return (
    <div className="max-w-md mx-auto card p-6 rounded shadow">
      <h2 className="text-xl font-bold mb-4">Profile</h2>
      <form onSubmit={save} className="space-y-3">
        <input value={form.name} onChange={e=>setForm({...form, name:e.target.value})} className="w-full border p-2 rounded" />
        <input value={form.email} onChange={e=>setForm({...form, email:e.target.value})} className="w-full border p-2 rounded" />
        <button className="w-full btn-primary py-2 rounded">Save</button>
      </form>
    </div>
  );
}
