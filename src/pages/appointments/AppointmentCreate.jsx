import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import appointmentService from "../../services/appointmentService";
import doctorService from "../../services/doctorService";
import patientService from "../../services/patientService";

export default function AppointmentCreate() {
  const nav = useNavigate();

  const [doctors, setDoctors] = useState([]);
  const [patients, setPatients] = useState([]);

  const [form, setForm] = useState({
    doctorId: "",
    patientId: "",
    date: "",
    time: "",
    reason: "",
  });

  useEffect(() => {
    loadDropdowns();
  }, []);

  const loadDropdowns = async () => {
    try {
      const doctorResponse = await doctorService.list();
      const patientResponse = await patientService.list();

      // Ensure we always set arrays
      setDoctors(Array.isArray(doctorResponse) ? doctorResponse : doctorResponse.doctors || []);
      setPatients(Array.isArray(patientResponse) ? patientResponse : patientResponse.patients || []);
    } catch (err) {
      console.error("Failed to load dropdowns", err);
      setDoctors([]);
      setPatients([]);
    }
  };

  const submit = async (e) => {
    e.preventDefault();

    const data = {
      doctor: { id: Number(form.doctorId) },
      patient: { id: Number(form.patientId) },
      date: form.date,
      time: form.time,
      reason: form.reason,
    };

    await appointmentService.create(data);
    nav("/appointments");
  };

  return (
    <div className="ml-64 p-6">
      <h2 className="text-2xl font-bold mb-4">Create Appointment</h2>

      <form onSubmit={submit} className="bg-white shadow p-6 rounded max-w-xl">

        <label className="block mb-2 font-semibold">Select Doctor</label>
        <select
               className="border p-2 mb-4 w-full"
                   value={form.doctorId}
             onChange={(e) => setForm({ ...form, doctorId: e.target.value })}
             >
          <option value=""> Choose Doctor </option>
             {Array.isArray(doctors) &&
             doctors.map((d) => (
           <option key={d.id} value={d.id}>
              {d.name} ({d.specialization})
            </option>
           ))}
        </select>


        <label className="block mb-2 font-semibold">Select Patient</label>
        <select
          className="border p-2 mb-4 w-full"
          value={form.patientId}
          onChange={(e) => setForm({ ...form, patientId: e.target.value })}
        >
          <option value=""> Choose Patient </option>
          {Array.isArray(patients) &&
            patients.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name} ({p.gender})
              </option>
            ))}
        </select>

        <label className="block mb-2 font-semibold">Date</label>
        <input
          type="date"
          className="border p-2 mb-4 w-full"
          value={form.date}
          onChange={(e) => setForm({ ...form, date: e.target.value })}
        />

        <label className="block mb-2 font-semibold">Time</label>
        <input
          type="time"
          className="border p-2 mb-4 w-full"
          value={form.time}
          onChange={(e) => setForm({ ...form, time: e.target.value })}
        />

        <label className="block mb-2 font-semibold">Reason</label>
        <input
          type="text"
          placeholder="Checkup, Fever, etc."
          className="border p-2 mb-4 w-full"
          value={form.reason}
          onChange={(e) => setForm({ ...form, reason: e.target.value })}
        />

        <button
          type="submit"
          className="px-4 py-2 bg-blue-600 text-white rounded"
        >
          Save Appointment
        </button>
      </form>
    </div>
  );
}
