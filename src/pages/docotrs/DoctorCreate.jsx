import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import doctorService from "../../services/doctorService";

export default function DoctorCreate() {
  const [form, setForm] = useState({
    name: "",
    specialization: "",
    email: "",
  });

  const nav = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    await doctorService.create(form);
    nav("/doctors");
  };

  return (
    <div className="ml-64 p-6 max-w-xl">
      <h2 className="text-2xl mb-4">Add Doctor</h2>

      <form onSubmit={submit} className="card p-4 border rounded">
        {Object.keys(form).map(key => (
          <div key={key} className="mb-4">
            <label className="block mb-1 capitalize">{key}</label>
            <input
              className="border p-2 w-full"
              value={form[key]}
              onChange={e => setForm({ ...form, [key]: e.target.value })}
            />
          </div>
        ))}

        <button className="px-4 py-2 bg-blue-600 text-white rounded">Save</button>
      </form>
    </div>
  );
}
