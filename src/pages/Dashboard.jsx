// pages/Dashboard.jsx
import React, { useEffect, useState } from "react";
import DashboardCard from "../components/DashboardCard";
import adminService from "../services/adminService";
import doctorService from "../services/doctorService";
import patientService from "../services/patientService";
import appointmentService from "../services/appointmentService";
import prescriptionService from "../services/prescriptionService";

export default function Dashboard() {
  const [counts, setCounts] = useState({
    admins: 0,
    doctors: 0,
    patients: 0,
    appointments: 0,
    prescriptions: 0,
  });

  useEffect(() => {
    const fetchCounts = async () => {
      try {
        const [a, d, p, ap, pr] = await Promise.all([
          adminService.list(),
          doctorService.list(),
          patientService.list(),
          appointmentService.list(),
          prescriptionService.list(),
        ]);

        // Normalize Axios responses: if { data: [...] }, use .data
        const getLength = (res) => (Array.isArray(res) ? res.length : res?.data?.length || 0);

        setCounts({
          admins: getLength(a),
          doctors: getLength(d),
          patients: getLength(p),
          appointments: getLength(ap),
          prescriptions: getLength(pr),
        });
      } catch (err) {
        console.error("Failed to fetch counts", err);
      }
    };

    fetchCounts();
  }, []);

  return (
    <div className="ml-64 p-6">
      <h2 className="text-2xl mb-4">Dashboard</h2>
      <div className="grid grid-cols-3 gap-6">
        <DashboardCard title="Admins" value={counts.admins} color="yellow" />
        <DashboardCard title="Doctors" value={counts.doctors} color="blue" />
        <DashboardCard title="Patients" value={counts.patients} color="red" />
        <DashboardCard title="Appointments" value={counts.appointments} color="green" />
        <DashboardCard title="Prescriptions" value={counts.prescriptions} color="pink" />
      </div>
    </div>
  );
}
