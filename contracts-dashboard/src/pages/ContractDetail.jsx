import React, { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import axios from "axios";

export default function ContractDetail() {
  const { id } = useParams();
  const [contract, setContract] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    setLoading(true);
    axios.get("/contracts.json")
      .then((res) => {
        const found = res.data.find((c) => c.id === id);
        if (!found) {
          setError("Contract not found");
        } else {
          setContract(found);
        }
        setLoading(false);
      })
      .catch(() => {
        setError("Failed to fetch contract");
        setLoading(false);
      });
  }, [id]);

  if (loading) return <div className="p-8">Loading...</div>;
  if (error) return <div className="p-8 text-red-600">{error}</div>;
  if (!contract) return null;

  return (
    <div className="min-h-screen p-6">
      <div className="max-w-4xl mx-auto bg-white rounded shadow p-6">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h1 className="text-2xl font-bold">{contract.name}</h1>
            <div className="text-sm text-gray-600">{contract.parties}</div>
          </div>
          <div className="text-sm text-right">
            <div>Start: {contract.start || "-"}</div>
            <div>Expiry: {contract.expiry}</div>
            <div>Status: <span className="font-medium">{contract.status}</span></div>
            <div>Risk: <span className="font-medium">{contract.risk}</span></div>
          </div>
        </div>

        <section className="mb-6">
          <h2 className="font-semibold mb-2">Clauses</h2>
          <div className="grid md:grid-cols-2 gap-3">
            {contract.clauses.length === 0 && <div className="text-sm text-gray-500">No clauses found</div>}
            {contract.clauses.map((cl, idx) => (
              <div key={idx} className="p-3 border rounded">
                <div className="font-medium">{cl.title}</div>
                <div className="text-sm text-gray-700">{cl.summary}</div>
                <div className="text-xs text-gray-500 mt-1">Confidence: {(cl.confidence*100).toFixed(0)}%</div>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-6">
          <h2 className="font-semibold mb-2">AI Insights</h2>
          <div className="space-y-2">
            {contract.insights.length === 0 && <div className="text-sm text-gray-500">No insights</div>}
            {contract.insights.map((ins, i) => (
              <div key={i} className="p-3 border rounded flex justify-between">
                <div>{ins.message}</div>
                <div className="text-sm px-2 py-1 rounded text-white" style={{ background: ins.risk === "High" ? "#ef4444" : ins.risk === "Medium" ? "#f59e0b" : "#10b981" }}>
                  {ins.risk}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="font-semibold mb-2">Evidence</h2>
          <div className="space-y-2">
            {contract.evidence.length === 0 && <div className="text-sm text-gray-500">No evidence</div>}
            {contract.evidence.map((ev, i) => (
              <div key={i} className="p-3 border rounded">
                <div className="text-xs text-gray-500">{ev.source} — relevance {(ev.relevance*100).toFixed(0)}%</div>
                <div className="mt-1">{ev.snippet}</div>
              </div>
            ))}
          </div>
        </section>

        <div className="mt-6 flex gap-2">
          <button onClick={() => navigate(-1)} className="px-3 py-1 border rounded">Back</button>
          <Link to="/dashboard" className="px-3 py-1 border rounded">Dashboard</Link>
        </div>
      </div>
    </div>
  );
}
