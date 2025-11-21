import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Sidebar from "./components/Slidebar";
import Topbar from "./components/Topbar";

/* pages */
import Dashboard from "./pages/Dashboard";
import AdminList from "./pages/admins/AdminList";
import AdminCreate from "./pages/admins/AdminCreate";
import AdminEdit from "./pages/admins/AdminEdit";

import DoctorList from "./pages/docotrs/DoctorList";
import DoctorCreate from "./pages/docotrs/DoctorCreate";
import DoctorEdit from "./pages/docotrs/DoctorEdit";

import PatientList from "./pages/patients/PatientList";
import PatientCreate from "./pages/patients/PatientCreate";
import PatientEdit from "./pages/patients/PatientEdit";

import AppointmentList from "./pages/appointments/AppointmentList";
import AppointmentCreate from "./pages/appointments/AppointmentCreate";

import PrescriptionList from "./pages/prescriptions/PrescriptionList";
import PrescriptionCreate from "./pages/prescriptions/PrescriptionCreate";

export default function App() {
  return (
    <BrowserRouter>
      <div className="app-shell flex">
        <Sidebar />
        <div className="flex-1">
          <Topbar />
          <main className="content">
            <Routes>
              <Route path="/" element={<Navigate to="/dashboard" replace />} />
              <Route path="/dashboard" element={<Dashboard />} />

              <Route path="/admins" element={<AdminList />} />
              <Route path="/admins/create" element={<AdminCreate />} />
              <Route path="/admins/edit/:id" element={<AdminEdit />} />

              <Route path="/doctors" element={<DoctorList />} />
              <Route path="/doctors/create" element={<DoctorCreate />} />
              <Route path="/doctors/edit/:id" element={<DoctorEdit />} />

              <Route path="/patients" element={<PatientList />} />
              <Route path="/patients/create" element={<PatientCreate />} />
              <Route path="/patients/edit/:id" element={<PatientEdit />} />

              <Route path="/appointments" element={<AppointmentList />} />
              <Route path="/appointments/create" element={<AppointmentCreate />} />

              <Route path="/prescriptions" element={<PrescriptionList />} />
              <Route path="/prescriptions/create" element={<PrescriptionCreate />} />

            </Routes>
          </main>
        </div>
      </div>
    </BrowserRouter>
  );
}
