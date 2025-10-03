// src/pages/PostDeliveryResult.jsx
import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

function prettyDate(d) {
  if (!d) return "-";
  try {
    const dt = new Date(d);
    if (Number.isNaN(dt.getTime())) return d;
    return dt.toLocaleString();
  } catch {
    return d;
  }
}

export default function PostDeliveryResult() {
  const location = useLocation();
  const navigate = useNavigate();

  // Try to get record from navigation state first, fallback to localStorage
  const stateRecord = location.state && location.state.record ? location.state.record : null;
  let record = stateRecord;
  if (!record) {
    try {
      const raw = localStorage.getItem("lastPostDeliveryRecord");
      if (raw) record = JSON.parse(raw);
    } catch (err) {
      console.warn("Could not read lastPostDeliveryRecord:", err);
    }
  }

  if (!record) {
    return (
      <div className="p-8 max-w-3xl mx-auto text-center">
        <h2 className="text-xl font-semibold mb-4">No record available</h2>
        <p className="text-gray-600 mb-6">It seems we don't have a recently submitted record to show.</p>
        <div className="flex justify-center gap-3">
          <button onClick={() => navigate("/post-del")} className="px-4 py-2 bg-orange-600 text-white rounded">Submit new</button>
          <button onClick={() => navigate("/")} className="px-4 py-2 border rounded">Go home</button>
        </div>
      </div>
    );
  }

  // Render details
  return (
    <div className="p-8 max-w-3xl mx-auto">
      <div className="bg-white p-6 rounded-2xl shadow border border-gray-100">
        <h2 className="text-2xl font-semibold text-orange-700 mb-4">Submission successful</h2>
        <p className="text-sm text-gray-600 mb-6">
          The information below was recorded successfully.
        </p>

        <div className="grid grid-cols-1 gap-3">
          <div className="flex justify-between">
            <span className="font-medium text-gray-700">Mother's name</span>
            <span>{record.mother_name || "-"}</span>
          </div>

          <div className="flex justify-between">
            <span className="font-medium text-gray-700">Delivery date</span>
            <span>{record.delivery_date ? (record.delivery_date.slice?.(0,10) || record.delivery_date) : "-"}</span>
          </div>

          <div className="flex justify-between">
            <span className="font-medium text-gray-700">Complications</span>
            <span>{record.complications || "None"}</span>
          </div>

          <div className="flex justify-between">
            <span className="font-medium text-gray-700">Child weight (kg)</span>
            <span>{record.child_weight_kg ?? record.child_weight ?? "-"}</span>
          </div>

          <div className="flex justify-between">
            <span className="font-medium text-gray-700">Child diseases</span>
            <span>{record.child_diseases ? String(record.child_diseases) : "-"}</span>
          </div>

          <div className="flex justify-between">
            <span className="font-medium text-gray-700">Notes</span>
            <span>{record.notes || "-"}</span>
          </div>

          <div className="flex justify-between">
            <span className="font-medium text-gray-700">Submitted at</span>
            <span>{prettyDate(record.submitted_at || record.created_at)}</span>
          </div>

          <div className="flex justify-between">
            <span className="font-medium text-gray-700">Record ID</span>
            <span>{record.id ?? "-"}</span>
          </div>
        </div>

        <div className="mt-6 flex gap-3">
          <button onClick={() => navigate("/post-del")} className="px-4 py-2 bg-orange-600 text-white rounded">Submit another</button>
          <button onClick={() => navigate("/")} className="px-4 py-2 border rounded">Go home</button>
          <button onClick={() => { localStorage.removeItem("lastPostDeliveryRecord"); navigate("/"); }} className="px-4 py-2 text-sm rounded border">Dismiss & clear</button>
        </div>
      </div>
    </div>
  );
}