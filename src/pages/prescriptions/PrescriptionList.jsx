import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import prescriptionService from "../../services/prescriptionService";

export default function PrescriptionList() {
  const [items, setItems] = useState([]);

  const normalize = (res) =>
    Array.isArray(res) ? res : Array.isArray(res?.data) ? res.data : [];

  useEffect(() => {
    prescriptionService
      .list()
      .then((data) => setItems(normalize(data)))
      .catch((err) =>
        console.error("Failed to load prescriptions", err)
      );
  }, []);

  return (
    <div className="ml-64 p-6">
      <div className="flex justify-between">
        <h2 className="text-2xl font-semibold">Prescriptions</h2>
        <Link
          to="/prescriptions/create"
          className="px-4 py-2 bg-blue-600 text-white rounded"
        >
          Add Prescription
        </Link>
      </div>

      <table className="w-full mt-4 border">
        <thead className="bg-gray-100">
          <tr>
            <th className="p-2 border">ID</th>
            <th className="p-2 border">Appointment</th>
            <th className="p-2 border">Medicines</th>
            <th className="p-2 border">Notes</th>
          </tr>
        </thead>

        <tbody>
          {items.map((p) => (
            <tr key={p.id}>
              <td className="border p-2">{p.id}</td>

              <td className="border p-2">
                #{p.appointment?.id} — Dr. {p.appointment?.doctor?.name} /
                Patient: {p.appointment?.patient?.name}
              </td>
              <td className="border p-2">{p.medicines}</td>
              <td className="border p-2">{p.notes}</td>
            </tr>
          ))}
        </tbody>

      </table>
    </div>
  );
}
