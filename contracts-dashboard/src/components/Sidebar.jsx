import React from "react";
import { NavLink } from "react-router-dom";

export default function Sidebar() {
  const links = [
    { to: "/dashboard", label: "Contracts" },
    { to: "#", label: "Insights" },
    { to: "#", label: "Reports" },
    { to: "#", label: "Settings" },
  ];
  return (
    <aside className="w-60 bg-white p-4 border-r hidden md:block">
      <h2 className="text-lg font-bold mb-6">Contracts</h2>
      <nav className="space-y-2">
        {links.map((l) => (
          <NavLink
            key={l.label}
            to={l.to}
            className={({ isActive }) =>
              "block py-2 px-3 rounded " + (isActive ? "bg-blue-50 font-medium" : "text-gray-700")
            }
          >
            {l.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
