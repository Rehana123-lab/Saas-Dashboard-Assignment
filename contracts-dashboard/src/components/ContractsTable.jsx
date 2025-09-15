import React from "react";
import { Link } from "react-router-dom";

function RiskBadge({ risk }) {
  const map = {
    Low: "bg-green-100 text-green-800",
    Medium: "bg-yellow-100 text-yellow-800",
    High: "bg-red-100 text-red-800",
  };
  return <span className={`px-2 py-1 rounded text-xs ${map[risk] || "bg-gray-100"}`}>{risk}</span>;
}

export default function ContractsTable({ contracts }) {
  return (
    <div className="overflow-x-auto bg-white rounded shadow">
      <table className="min-w-full divide-y">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-4 py-2 text-left">Name</th>
            <th className="px-4 py-2 text-left">Parties</th>
            <th className="px-4 py-2 text-left">Expiry</th>
            <th className="px-4 py-2 text-left">Status</th>
            <th className="px-4 py-2 text-left">Risk</th>
            <th className="px-4 py-2 text-left">Action</th>
          </tr>
        </thead>
        <tbody className="divide-y">
          {contracts.map((c) => (
            <tr key={c.id}>
              <td className="px-4 py-3">{c.name}</td>
              <td className="px-4 py-3">{c.parties}</td>
              <td className="px-4 py-3">{c.expiry}</td>
              <td className="px-4 py-3">{c.status}</td>
              <td className="px-4 py-3"><RiskBadge risk={c.risk} /></td>
              <td className="px-4 py-3">
                <Link to={`/contracts/${c.id}`} className="text-blue-600 underline">
                  View
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
