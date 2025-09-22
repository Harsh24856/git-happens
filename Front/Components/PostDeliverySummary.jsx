// src/pages/PostDeliverySummary.jsx
import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

const API_BASE = process.env.REACT_APP_API_BASE || "";

export default function PostDeliverySummary() {
  const { id } = useParams();
  const [record, setRecord] = useState(null);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState(null);

  useEffect(() => {
    async function load() {
      if (!id) {
        setErr("No record id provided");
        setLoading(false);
        return;
      }
      try {
        const res = await fetch(`${API_BASE}/post-delivery/${id}`, {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${localStorage.getItem("token") || ""}`,
          },
        });
        const data = await res.json();
        if (!res.ok) {
          setErr(data.error || "Failed to load record");
          setLoading(false);
          return;
        }
        setRecord(data.record);
      } catch (e) {
        setErr("Server error");
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [id]);

  if (loading) return <div className="p-6">Loading…</div>;
  if (err) return (
    <div className="p-6">
      <p className="text-red-600 mb-4">{err}</p>
      <Link to="/" className="text-blue-600">Back</Link>
    </div>
  );

  if (!record) return <div className="p-6">No record found.</div>;

  return (
    <div className="max-w-3xl mx-auto p-6">
      <div className="bg-white p-6 rounded-xl shadow">
        <h2 className="text-xl font-semibold mb-4">Post-Delivery Summary</h2>

        <dl className="grid grid-cols-1 gap-3">
          <div>
            <dt className="text-sm text-gray-500">ID</dt>
            <dd className="font-medium">{record.id}</dd>
          </div>

          <div>
            <dt className="text-sm text-gray-500">Delivery Date</dt>
            <dd className="font-medium">{record.delivery_date}</dd>
          </div>

          <div>
            <dt className="text-sm text-gray-500">Child Weight (kg)</dt>
            <dd className="font-medium">{record.child_weight_kg}</dd>
          </div>

          <div>
            <dt className="text-sm text-gray-500">Complications</dt>
            <dd className="font-medium">{record.complications || "None"}</dd>
          </div>

          <div>
            <dt className="text-sm text-gray-500">Mother diseases</dt>
            <dd className="font-medium">{record.mother_diseases || "None"}</dd>
          </div>

          <div>
            <dt className="text-sm text-gray-500">Father diseases</dt>
            <dd className="font-medium">{record.father_diseases || "None"}</dd>
          </div>

          <div>
            <dt className="text-sm text-gray-500">Notes</dt>
            <dd className="font-medium">{record.notes || "—"}</dd>
          </div>

          <div>
            <dt className="text-sm text-gray-500">Submitted at</dt>
            <dd className="font-medium">{record.submitted_at || record.created_at}</dd>
          </div>
        </dl>

        <div className="mt-4 space-x-2">
          <Link to="/" className="text-blue-600">Back</Link>
          <a href={`/predictions/prediction_${record.id}.json`} target="_blank" rel="noreferrer" className="text-blue-600">View prediction JSON</a>
        </div>
      </div>
    </div>
  );
}