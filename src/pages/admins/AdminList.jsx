import React, {useEffect, useState} from "react";
import { Link } from "react-router-dom";
import adminService from "../../services/adminService";

export default function AdminList(){
  const [items, setItems] = useState([]);
  useEffect(()=>{ load(); }, []);
  const load = async ()=>{ const res = await adminService.list(); setItems(res.data || []); };

  const handleDelete = async (id) => { if(!window.confirm("Delete admin?")) return; await adminService.remove(id); load(); };

  return (
    <div className="ml-64 p-6">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-semibold">Admins</h2>
        <Link to="/admins/create" className="px-4 py-2 bg-blue-600 text-white rounded">Add Admin</Link>
      </div>

      <div className="card overflow-auto">
        <table className="min-w-full">
          <thead className="table-head">
            <tr>
              <th className="p-3 text-left">ID</th>
              <th className="p-3 text-left">Name</th>
              <th className="p-3 text-left">Email</th>
              <th className="p-3 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {items.map(a => (
              <tr key={a.id} className="border-t">
                <td className="p-3">{a.id}</td>
                <td className="p-3">{a.name}</td>
                <td className="p-3">{a.email}</td>
                <td className="p-3">
                  <Link to={`/admins/edit/${a.id}`} className="mr-2 text-blue-600">Edit</Link>
                  <button onClick={()=>handleDelete(a.id)} className="text-red-600">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
