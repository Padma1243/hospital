import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import doctorService from "../../services/doctorService";

export default function DoctorList() {
  const [doctors, setDoctors] = useState([]);

  const normalize = (res) =>
    Array.isArray(res) ? res : Array.isArray(res?.data) ? res.data : [];

  useEffect(() => {
    doctorService
      .list()
      .then((data) => setDoctors(normalize(data)))
      .catch((err) => {
        console.error("Failed to fetch doctors:", err);
        setDoctors([]);
      });
  }, []);

  return (
    <div className="ml-64 p-6">
      <div className="flex justify-between mb-4">
        <h2 className="text-2xl font-semibold">Doctors</h2>
        <Link
          to="/doctors/create"
          className="px-4 py-2 bg-blue-600 text-white rounded"
        >
          Add Doctor
        </Link>
      </div>

      <table className="w-full mt-4 border">
        <thead className="bg-gray-100">
          <tr>
            <th className="p-2 border">ID</th>
            <th className="p-2 border">Name</th>
            <th className="p-2 border">Specialization</th>
            <th className="p-2 border">Email</th>
            
          </tr>
        </thead>
        <tbody>
          {doctors.map((doc) => (
            <tr key={doc.id}>
              <td className="border p-2">{doc.id}</td>
              <td className="border p-2">{doc.name}</td>
              <td className="border p-2">{doc.specialization}</td>
              <td className="border p-2">{doc.email}</td>
              
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
