// components/DashboardCard.jsx
import React from "react";

export default function DashboardCard({ title, value, color = "blue" }) {
  const colors = {
    blue: "bg-blue-600",
    green: "bg-green-600",
    red: "bg-red-600",
    pink: "bg-pink-600",
    yellow: "bg-yellow-500",
  };

  return (
    <div className="card">
      <div className={`text-white p-4 rounded ${colors[color]}`}>
        <div className="text-sm">{title}</div>
        <div className="text-2xl font-bold">{value}</div>
      </div>
    </div>
  );
}
