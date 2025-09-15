import React, { useState, useRef } from "react";

export default function UploadModal({ isOpen, onClose }) {
  const [files, setFiles] = useState([]);
  const inputRef = useRef();

  if (!isOpen) return null;

  const handleFiles = (selected) => {
    const list = Array.from(selected).map((f, idx) => ({
      id: Date.now() + idx,
      file: f,
      name: f.name,
      status: "Uploading",
    }));
    setFiles((s) => [...list, ...s]);

    // simulate upload
    list.forEach((item, i) => {
      setTimeout(() => {
        setFiles((prev) =>
          prev.map((p) => (p.id === item.id ? { ...p, status: Math.random() > 0.15 ? "Success" : "Error" } : p))
        );
      }, 1200 + i * 800);
    });
  };

  return (
    <div className="fixed inset-0 bg-black/30 flex items-center justify-center z-50">
      <div className="bg-white w-full max-w-2xl p-6 rounded-lg">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-medium">Upload files</h3>
          <button onClick={onClose} className="text-gray-600">Close</button>
        </div>

        <div
          onDrop={(e) => {
            e.preventDefault();
            handleFiles(e.dataTransfer.files);
          }}
          onDragOver={(e) => e.preventDefault()}
          className="border-dashed border-2 border-gray-300 p-6 rounded text-center cursor-pointer"
          onClick={() => inputRef.current.click()}
        >
          Drag & drop files here or click to browse
          <input
            ref={inputRef}
            type="file"
            multiple
            className="hidden"
            onChange={(e) => handleFiles(e.target.files)}
          />
        </div>

        <div className="mt-4">
          <h4 className="text-sm font-medium">Uploads</h4>
          <ul className="mt-2 space-y-2">
            {files.map((f) => (
              <li key={f.id} className="flex items-center justify-between p-2 border rounded">
                <div>
                  <div className="text-sm">{f.name}</div>
                  <div className="text-xs text-gray-500">{f.status}</div>
                </div>
                <div>
                  {f.status === "Uploading" ? <span className="text-xs">⏳</span> : f.status === "Success" ? <span className="text-xs text-green-600">✔</span> : <span className="text-xs text-red-600">✖</span>}
                </div>
              </li>
            ))}
            {files.length === 0 && <li className="text-sm text-gray-500">No files yet</li>}
          </ul>
        </div>
      </div>
    </div>
  );
}
