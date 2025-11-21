import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import patientService from "../../services/patientService";

export default function PatientList() {
  const [patients, setPatients] = useState([]);

  const normalize = (res) =>
    Array.isArray(res) ? res : Array.isArray(res?.data) ? res.data : [];

  useEffect(() => {
    patientService
      .list()
      .then((data) => setPatients(normalize(data)))
      .catch((err) => {
        console.error("Failed to fetch patients", err);
        setPatients([]);
      });
  }, []);

  const handleDelete = async (id) => {
    await patientService.remove(id);
    setPatients((prev) => prev.filter((p) => p.id !== id));
  };

  return (
    <div className="ml-64 p-6">
      <div className="flex justify-between">
        <h2 className="text-2xl">Patients</h2>
        <Link
          to="/patients/create"
          className="px-4 py-2 bg-blue-600 text-white rounded"
        >
          Add Patient
        </Link>
      </div>

      <table className="w-full mt-4 border">
        <thead className="bg-gray-100">
          <tr>
            <th className="p-2 border">ID</th>
            <th className="p-2 border">Name</th>
            <th className="p-2 border">Age</th>
            <th className="p-2 border">Gender</th>
            <th className="p-2 border">Contact</th>
            <th className="p-2 border">Actions</th>
          </tr>
        </thead>

        <tbody>
          {patients.map((p) => (
            <tr key={p.id}>
              <td className="p-2 border">{p.id}</td>
              <td className="p-2 border">{p.name}</td>
              <td className="p-2 border">{p.age}</td>
              <td className="p-2 border capitalize">{p.gender}</td>
              <td className="p-2 border">{p.contact}</td>
              

              <td className="p-2 border">
                <Link
                  to={`/patients/edit/${p.id}`}
                  className="px-2 py-1 bg-green-600 text-white rounded mr-2"
                >
                  Edit
                </Link>

                <button
                  onClick={() => handleDelete(p.id)}
                  className="px-2 py-1 bg-red-600 text-white rounded"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>

      </table>
    </div>
  );
}
