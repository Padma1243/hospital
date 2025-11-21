import React, { useEffect, useState } from "react";
import appointmentService from "../../services/appointmentService";

export default function AppointmentList() {
  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
    load();
  }, []);

  const load = async () => {
    const data = await appointmentService.list();
    setAppointments(data);
  };

  return (
    <div className="ml-64 p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Appointments</h2>

        <a
          href="/appointments/create"
          className="px-4 py-2 bg-blue-600 text-white rounded"
        >
          + Add Appointment
        </a>
      </div>

      <table className="w-full bg-white shadow rounded">
        <thead>
          <tr className="bg-gray-200 text-left">
            <th className="p-3">ID</th>
            <th className="p-3">Doctor</th>
            <th className="p-3">Patient</th>
            <th className="p-3">Date</th>
            <th className="p-3">Time</th>
            <th className="p-3">Reason</th>
          </tr>
        </thead>

        <tbody>
          {appointments.map((a) => (
            <tr key={a.id} className="border-b">
              <td className="p-3">{a.id}</td>
              <td className="p-3">{a.doctor?.name}</td>
              <td className="p-3">{a.patient?.name}</td>
              <td className="p-3">{a.date}</td>
              <td className="p-3">{a.time}</td>
              <td className="p-3">{a.reason}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
