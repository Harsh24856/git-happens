// src/pages/PostDelivery.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const API_BASE = "http://localhost:3000";

export default function PostDelivery({ user }) {
  const navigate = useNavigate();

  if (!user) {
    return <div className="p-6">Please sign in to submit post-delivery data.</div>;
  }

  const [formData, setFormData] = useState({
    mother_name: "",
    delivery_date: "",
    complications: "",
    child_weight: "",
    child_diseases: [],
    notes: "",
  });
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((p) => ({ ...p, [name]: value }));
  };

  const handleNumberChange = (e) => {
    const { name, value } = e.target;
    const cleaned = value.replace(/[^0-9.]/g, "");
    setFormData((p) => ({ ...p, [name]: cleaned }));
  };

  const validate = () => {
    const errors = [];
    if (!formData.mother_name.trim()) errors.push("Mother's name");
    if (!formData.delivery_date) errors.push("Delivery date");
    if (!formData.child_weight || Number(formData.child_weight) <= 0) {
      errors.push("Child weight (positive)");
    }
    return errors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errors = validate();
    if (errors.length) {
      alert("Please complete: " + errors.join(", "));
      return;
    }

    const payload = {
      mother_name: formData.mother_name.trim(),
      delivery_date: formData.delivery_date,
      complications: formData.complications.trim() || null,
      child_weight_kg: parseFloat(formData.child_weight),
      child_diseases:
        Array.isArray(formData.child_diseases) && formData.child_diseases.length
          ? formData.child_diseases.map((s) => String(s).trim()).filter(Boolean)
          : null,
      notes: formData.notes.trim() || null,
      submitted_at: new Date().toISOString(),
    };

    try {
      setSubmitting(true);
      const res = await fetch(`${API_BASE}/post-delivery`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token") || ""}`,
        },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      setSubmitting(false);

      if (!res.ok) {
        alert(data.error || data.detail || "Failed to submit");
        return;
      }

      // Save the created record to localStorage as fallback, and navigate with state
      try {
        if (data.record) {
          localStorage.setItem("lastPostDeliveryRecord", JSON.stringify(data.record));
        }
      } catch (err) {
        // ignore localStorage errors
        console.warn("Could not save record locally", err);
      }

      // Navigate to result page, pass record in state if available
      navigate("/post-delivery/result", { state: { record: data.record || null } });
    } catch (err) {
      setSubmitting(false);
      console.error("Submission error:", err);
      alert("Server error, please try again.");
    }
  };

  const resetForm = () =>
    setFormData({
      mother_name: "",
      delivery_date: "",
      complications: "",
      child_weight: "",
      child_diseases: [],
      notes: "",
    });

  return (
    <div className="max-w-3xl mx-auto p-6">
      <div className="bg-white shadow-xl rounded-2xl overflow-hidden border border-orange-100">
        {/* Header with light background image (absolute layered) */}
        <div className="bg-[#ffe4e4] px-6 py-5 border-b border-orange-100 relative overflow-hidden">
          <div
            aria-hidden="true"
            className="absolute inset-0 pointer-events-none"
            style={{
              backgroundImage: "url('/images/final.svg')",
              backgroundRepeat: "no-repeat",
              backgroundPosition: "right center",
              backgroundSize: "40%",
              opacity: 1,
              mixBlendMode: "normal",
            }}
          />
          <div className="absolute inset-0 bg-orange-50/60 pointer-events-none" />

          <h2 className="relative text-2xl font-semibold text-orange-700 flex items-center gap-3">
            <span className="inline-flex items-center justify-center h-10 w-10">
              <img
                src="/images/logo.svg"
                alt="pregnancy icon"
                className="max-h-8 w-auto object-contain"
              />
            </span>
            Post-Delivery Data Collection
          </h2>

          <p className="relative text-sm text-orange-700/70 mt-1">
            Please fill in the details below carefully.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          {/* Mother's Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Mother's Name
            </label>
            <input
              type="text"
              name="mother_name"
              value={formData.mother_name}
              onChange={handleChange}
              placeholder="Enter mother's full name"
              className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500"
            />
          </div>

          {/* Date of Delivery */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Date of Delivery
            </label>
            <input
              type="date"
              name="delivery_date"
              value={formData.delivery_date}
              onChange={handleChange}
              className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500"
            />
          </div>

          {/* Complications */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Any complications during delivery
            </label>
            <textarea
              name="complications"
              value={formData.complications}
              onChange={handleChange}
              placeholder="Describe complications (leave blank if none)"
              className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500"
              rows={3}
            />
          </div>

          {/* Child Weight */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Child weight at birth (kg)
            </label>
            <input
              name="child_weight"
              value={formData.child_weight}
              onChange={handleNumberChange}
              placeholder="e.g., 3.2"
              className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500"
            />
          </div>

          {/* Child Diseases */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Any known diseases in child
            </label>
            <input
              name="child_diseases"
              value={Array.isArray(formData.child_diseases) ? formData.child_diseases.join(",") : formData.child_diseases}
              onChange={(e) =>
                setFormData((p) => ({ ...p, child_diseases: e.target.value.split(",") }))
              }
              placeholder="e.g., Jaundice, Heart condition"
              className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500"
            />
            <p className="text-xs text-gray-500 mt-1">
              Enter multiple diseases separated by commas
            </p>
          </div>

          {/* Notes */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Additional notes
            </label>
            <input
              name="notes"
              value={formData.notes}
              onChange={handleChange}
              placeholder="Optional"
              className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500"
            />
          </div>

          {/* Actions */}
          <div className="flex gap-3">
            <button
              type="submit"
              disabled={submitting}
              className={`flex-1 py-3 rounded-xl transition shadow ${
                submitting ? "bg-gray-300 text-gray-600" : "bg-orange-600 text-white hover:bg-orange-700"
              }`}
            >
              {submitting ? "Submitting..." : "Submit"}
            </button>
            <button
              type="button"
              onClick={resetForm}
              disabled={submitting}
              className="px-5 py-3 rounded-xl border border-gray-300 hover:bg-gray-50"
            >
              Reset
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}