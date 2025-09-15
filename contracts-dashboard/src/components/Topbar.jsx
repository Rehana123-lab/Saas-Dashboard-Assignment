import React from "react";
import { useAuth } from "../context/AuthContext";

export default function Topbar({ onOpenUpload }) {
  const { user, logout } = useAuth();

  return (
    <div className="flex items-center justify-between p-4 bg-white border-b">
      <div className="text-sm text-gray-600">Search / Filters placed in main content</div>
      <div className="flex items-center gap-4">
        <button
          onClick={onOpenUpload}
          className="px-3 py-1 border rounded text-sm hover:bg-gray-50"
        >
          Upload
        </button>
        <div className="flex items-center gap-2">
          <div className="text-sm">{user?.username}</div>
          <button onClick={logout} className="text-sm text-red-500">
            Logout
          </button>
        </div>
      </div>
    </div>
  );
}
