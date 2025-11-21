import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import prescriptionService from "../../services/prescriptionService";
import appointmentService from "../../services/appointmentService";

export default function PrescriptionCreate() {
  const nav = useNavigate();

  const [appointments, setAppointments] = useState([]);
  const [form, setForm] = useState({
    appointmentId: "",
    medicines: "",
    notes: "",
  });

  useEffect(() => {
    loadAppointments();
  }, []);

  const loadAppointments = async () => {
    try {
      const data = await appointmentService.list();
      setAppointments(data);
    } catch (err) {
      console.error("Failed to load appointments", err);
    }
  };

  const submit = async (e) => {
    e.preventDefault();

    if (!form.appointmentId || !form.medicines ) {
      alert("Please fill all required fields.");
      return;
    }

    const appointment = appointments.find(
      (a) => a.id === Number(form.appointmentId)
    );

    if (!appointment) {
      alert("Invalid appointment selected");
      return;
    }

    const data = {
      medicines: form.medicines,
      notes: form.notes
    };

    try {
      await prescriptionService.createDoctorPatient(
        appointment.doctor.id,
        appointment.patient.id,
        data
      );
      alert("Prescription created successfully!");
      nav("/prescriptions");
    } catch (err) {
      console.error("Failed to create prescription", err);
      alert("Error creating prescription. Check console for details.");
    }
  };

  return (
    <div className="ml-64 p-6">
      <h2 className="text-2xl font-bold mb-4">Create Prescription</h2>

      <form onSubmit={submit} className="bg-white shadow p-6 rounded max-w-xl">
        <label className="block mb-2 font-semibold">Select Appointment</label>
        <select
          className="border p-2 mb-4 w-full"
          value={form.appointmentId}
          onChange={(e) => setForm({ ...form, appointmentId: e.target.value })}
        >
          <option value="">Choose Appointment</option>
          {appointments.map((a) => (
            <option key={a.id} value={a.id}>
              #{a.id} - Dr. {a.doctor?.name} / Patient: {a.patient?.name}
            </option>
          ))}
        </select>

        <label className="block mb-2 font-semibold">Medicines</label>
        <input
          type="text"
          placeholder="Paracetamol, etc."
          className="border p-2 mb-4 w-full"
          value={form.medicines}
          onChange={(e) => setForm({ ...form, medicines: e.target.value })}
        />

        

        <label className="block mb-2 font-semibold">Notes</label>
        <input
          type="text"
          placeholder="Optional notes"
          className="border p-2 mb-4 w-full"
          value={form.notes}
          onChange={(e) => setForm({ ...form, notes: e.target.value })}
        />

        <button
          type="submit"
          className="px-4 py-2 bg-blue-600 text-white rounded"
        >
          Save Prescription
        </button>
      </form>
    </div>
  );
}
