import React, { useEffect, useState } from "react";
import axios from "axios";
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import ContractsTable from "../components/ContractsTable";
import UploadModal from "../components/UploadModal";

export default function Dashboard() {
  const [contracts, setContracts] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [riskFilter, setRiskFilter] = useState("");
  const [page, setPage] = useState(1);
  const [isUploadOpen, setIsUploadOpen] = useState(false);

  const PER_PAGE = 10;

  useEffect(() => {
    setLoading(true);
    axios.get("/contracts.json")
      .then((res) => {
        setContracts(res.data);
        setLoading(false);
      })
      .catch((err) => {
        setError("Failed to load contracts");
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    let data = [...contracts];
    if (query) {
      const q = query.toLowerCase();
      data = data.filter((c) => c.name.toLowerCase().includes(q) || c.parties.toLowerCase().includes(q));
    }
    if (statusFilter) data = data.filter((c) => c.status === statusFilter);
    if (riskFilter) data = data.filter((c) => c.risk === riskFilter);
    setFiltered(data);
    setPage(1);
  }, [contracts, query, statusFilter, riskFilter]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const pageData = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  return (
    <div className="min-h-screen flex">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Topbar onOpenUpload={() => setIsUploadOpen(true)} />
        <main className="p-6">
          <div className="mb-4 flex flex-col md:flex-row md:items-center md:justify-between gap-3">
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="p-2 border rounded w-full md:w-1/3"
              placeholder="Search by name or parties"
            />
            <div className="flex gap-2 items-center">
              <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="p-2 border rounded">
                <option value="">All Statuses</option>
                <option value="Active">Active</option>
                <option value="Expired">Expired</option>
                <option value="Renewal Due">Renewal Due</option>
              </select>
              <select value={riskFilter} onChange={(e) => setRiskFilter(e.target.value)} className="p-2 border rounded">
                <option value="">All Risks</option>
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
              </select>
            </div>
          </div>

          {loading && <div className="p-6 bg-white rounded shadow">Loading contracts...</div>}
          {error && <div className="p-6 bg-red-50 text-red-600 rounded shadow">{error}</div>}
          {!loading && !error && filtered.length === 0 && <div className="p-6 bg-white rounded shadow">No contracts yet</div>}

          {!loading && !error && filtered.length > 0 && (
            <>
              <ContractsTable contracts={pageData} />
              <div className="flex items-center justify-between mt-4">
                <div className="text-sm text-gray-600">Showing {pageData.length} of {filtered.length}</div>
                <div className="flex gap-2 items-center">
                  <button disabled={page===1} onClick={() => setPage((p) => Math.max(1, p-1))} className="px-3 py-1 border rounded disabled:opacity-50">Prev</button>
                  <div>Page {page} / {totalPages}</div>
                  <button disabled={page===totalPages} onClick={() => setPage((p) => Math.min(totalPages, p+1))} className="px-3 py-1 border rounded disabled:opacity-50">Next</button>
                </div>
              </div>
            </>
          )}
        </main>
      </div>

      <UploadModal isOpen={isUploadOpen} onClose={() => setIsUploadOpen(false)} />
    </div>
  );
}
