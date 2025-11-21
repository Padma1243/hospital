import React, {useState} from "react";
import { useNavigate } from "react-router-dom";
import adminService from "../../services/adminService";

export default function AdminCreate(){
  const [form, setForm] = useState({ name: "", email: "" });
  const nav = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    await adminService.create(form);
    nav("/admins");
  };

  return (
    <div className="ml-64 p-6">
      <h2 className="text-2xl mb-4">Create Admin</h2>
      <form onSubmit={submit} className="card max-w-xl">
        <label className="block mb-2">Name</label>
        <input className="border p-2 mb-4 w-full" value={form.name} onChange={e=>setForm({...form, name:e.target.value})}/>
        <label className="block mb-2">Email</label>
        <input className="border p-2 mb-4 w-full" value={form.email} onChange={e=>setForm({...form, email:e.target.value})}/>
        <div className="flex gap-2">
          <button className="px-4 py-2 bg-blue-600 text-white rounded">Save</button>
        </div>
      </form>
    </div>
  );
}

