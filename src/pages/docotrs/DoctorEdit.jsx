import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import doctorService from "../../services/doctorService";

export default function DoctorEdit() {
  const { id } = useParams();
  const nav = useNavigate();
  const [form, setForm] = useState({
    name: "",
    specialization: "",
    email: "",
  });

  useEffect(() => {
    doctorService.get(id)
      .then(data => setForm(data || {}))
      .catch(err => console.error("Failed to load doctor", err));
  }, [id]);

  const submit = async (e) => {
    e.preventDefault();
    try {
      await doctorService.update(id, form);
      nav("/doctors");
    } catch (err) {
      console.error("Failed to update doctor", err);
      alert("Error updating doctor. Check console.");
    }
  };

  return (
    <div className="ml-64 p-6 max-w-xl">
      <h2 className="text-2xl mb-4">Edit Doctor</h2>

      <form onSubmit={submit} className="card p-4 border rounded">
        {form && Object.keys(form).map(key => (
          <div key={key} className="mb-4">
            <label className="block mb-1 capitalize">{key}</label>
            <input
              className="border p-2 w-full"
              value={form[key] || ""}
              onChange={e => setForm({ ...form, [key]: e.target.value })}
            />
          </div>
        ))}

        <button className="px-4 py-2 bg-green-600 text-white rounded">Update</button>
      </form>
    </div>
  );
}
