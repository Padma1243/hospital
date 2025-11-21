import { NavLink } from "react-router-dom";
import { FaHome, FaUser, FaUserMd, FaUsers, FaCalendarAlt, FaPrescription } from "react-icons/fa";

export default function Sidebar(){
  const linkClass = ({isActive}) => "flex items-center gap-3 px-4 py-2 rounded-md " + (isActive ? "bg-white text-gray-900 shadow" : "text-gray-200 hover:bg-gray-800");
  return (
    <aside className="sidebar h-screen bg-gray-900 text-white p-6 fixed">
      <h2 className="text-2xl font-bold mb-6">Hospital Admin</h2>
      <nav className="space-y-2">
        <NavLink to="/dashboard" className={linkClass}><FaHome/> Dashboard</NavLink>
        <NavLink to="/admins" className={linkClass}><FaUser/> Admins</NavLink>
        <NavLink to="/doctors" className={linkClass}><FaUserMd/> Doctors</NavLink>
        <NavLink to="/patients" className={linkClass}><FaUsers/> Patients</NavLink>
        <NavLink to="/appointments" className={linkClass}><FaCalendarAlt/> Appointments</NavLink>
        <NavLink to="/prescriptions" className={linkClass}><FaPrescription/> Prescriptions</NavLink>
      </nav>
    </aside>
  );
}
