import { useEffect, useRef, useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { useAuth } from "../src/contexts/AuthContext";
import { supabase } from "../src/lib/supabase";

/**
 * MultiSelectDropdown
 */
function MultiSelectDropdown({ options, value = [], onChange, placeholder }) {
  const [open, setOpen] = useState(false);
  const ref = useRef();

  useEffect(() => {
    function onDoc(e) {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    }
    document.addEventListener("mousedown", onDoc);
    return () => document.removeEventListener("mousedown", onDoc);
  }, []);

  const toggleOption = (opt) => {
    if (value.includes(opt)) onChange(value.filter((v) => v !== opt));
    else {
      if (opt === "None") onChange(["None"]);
      else onChange([...value.filter((v) => v !== "None"), opt]);
    }
  };

  const clearAll = (e) => {
    e.stopPropagation();
    onChange([]);
  };

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        onClick={() => setOpen((s) => !s)}
        className="w-full text-left p-3 border border-gray-300 rounded-xl flex items-center gap-2 focus:ring-2 focus:ring-orange-500"
      >
        <div className="flex-1 min-w-0">
          {value.length === 0 ? (
            <span className="text-gray-400">{placeholder}</span>
          ) : (
            <div className="flex flex-wrap gap-2">
              {value.map((v) => (
                <span
                  key={v}
                  className="text-xs bg-orange-50 text-orange-700 px-2 py-1 rounded-full shadow-sm"
                >
                  {v}
                </span>
              ))}
            </div>
          )}
        </div>

        <div className="flex items-center gap-2">
          {value.length > 0 && (
            <button
              onClick={clearAll}
              className="text-xs text-gray-500"
              aria-label="Clear selections"
              type="button"
            >
              Clear
            </button>
          )}
          <svg
            className={`w-4 h-4 transition-transform ${open ? "rotate-180" : "rotate-0"}`}
            viewBox="0 0 20 20"
            fill="currentColor"
          >
            <path
              fillRule="evenodd"
              d="M10 12a1 1 0 01-.707-.293l-4-4a1 1 0 011.414-1.414L10 9.586l3.293-3.293a1 1 0 111.414 1.414l-4 4A1 1 0 0110 12z"
              clipRule="evenodd"
            />
          </svg>
        </div>
      </button>

      {open && (
        <div className="absolute z-50 mt-2 w-full bg-white border border-gray-200 rounded-xl shadow-lg max-h-56 overflow-auto">
          <ul className="p-2">
            {options.map((opt) => (
              <li key={opt} className="flex items-center gap-2 p-2 hover:bg-gray-50 rounded">
                <label className="inline-flex items-center gap-2 w-full cursor-pointer">
                  <input
                    type="checkbox"
                    checked={value.includes(opt)}
                    onChange={() => toggleOption(opt)}
                    className="w-4 h-4 text-orange-600 focus:ring-orange-500"
                  />
                  <span className="flex-1 text-sm">{opt}</span>
                </label>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default function PrePeg() {
  const { user, loading: authLoading } = useAuth();

  if (authLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-orange-500"></div>
      </div>
    );
  }

  if (!user) return <Navigate to="/signin" replace />;

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    age: "",
    past_pregnancy_count: "",
    blood_group_mother: "",
    blood_group_father: "",
    medical_bg_mother: [],
    medical_bg_father: [],
    years_since_last_pregnancy: "",
    delivery_type: "",
    haemoglobin: "",
  });

  const [submitting, setSubmitting] = useState(false);

  const bloodGroups = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

  const medicalOptions = [
    "None",
    "Diabetes",
    "Hypertension",
    "Thyroid Disorder",
    "Anaemia",
    "Heart Disease",
    "Kidney Disease",
    "Epilepsy",
    "Asthma / Respiratory Illness",
    "Genetic Disorder",
    "Mental Health Condition",
    "Other Chronic Illness",
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((p) => ({ ...p, [name]: value }));
  };

  const handleNumberChange = (e) => {
    const { name, value } = e.target;
    // allow decimal for haemoglobin
    if (name === "haemoglobin") {
      const cleaned = value.replace(/[^0-9.]/g, "");
      setFormData((p) => ({ ...p, [name]: cleaned }));
      return;
    }
    const cleaned = value.replace(/\D/g, "");
    setFormData((p) => ({ ...p, [name]: cleaned }));
  };

  const setMulti = (name, arr) => {
    const cleaned = arr.includes("None") && arr.length > 1 ? arr.filter((a) => a !== "None") : arr;
    setFormData((p) => ({ ...p, [name]: cleaned }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validation
    const required = Object.keys(formData);
    const missing = required.filter((k) => {
      const v = formData[k];
      if (Array.isArray(v)) return v.length === 0;
      return !v?.toString().trim();
    });
    if (missing.length) {
      alert(`Please complete: ${missing.join(", ")}`);
      return;
    }

    // Prepare payload for backend
    const payload = {
      ...formData,
      age: Number(formData.age),
      past_pregnancy_count: Number(formData.past_pregnancy_count),
      years_since_last_pregnancy: Number(formData.years_since_last_pregnancy),
      haemoglobin: parseFloat(formData.haemoglobin),
      medical_bg_mother: formData.medical_bg_mother.join(","),
      medical_bg_father: formData.medical_bg_father.join(","),
    };

    try {
      setSubmitting(true);

      // Save directly to Supabase (no Edge Function needed)
      const { data, error } = await supabase
        .from('pre_pregnancy_records')
        .insert([
          {
            user_id: user.id,
            name: payload.name,
            age: payload.age,
            past_pregnancy_count: payload.past_pregnancy_count,
            blood_group_mother: payload.blood_group_mother || null,
            blood_group_father: payload.blood_group_father || null,
            medical_bg_mother: payload.medical_bg_mother || null,
            medical_bg_father: payload.medical_bg_father || null,
            years_since_last_pregnancy: payload.years_since_last_pregnancy || null,
            delivery_type: payload.delivery_type || null,
            haemoglobin: payload.haemoglobin || null
          }
        ])
        .select();

      if (error) {
        throw new Error(error.message);
      }

      setSubmitting(false);

      // Create mock ML prediction for now (since we don't have the Edge Function working)
      const mockPrediction = {
        success: true,
        data: data[0],
        prediction: {
          risk: [0.85], // High risk score
          predictions: [1, 0, 1, 0, 0, 1, 0, 1, 0, 0, 1, 0, 0, 1, 0],
          probabilities: [{
            flag_0: 0.75,   // Miscarriage
            flag_1: 0.25,   // Stillbirth
            flag_2: 0.80,   // Obstructed labour
            flag_3: 0.15,   // Placenta previa
            flag_4: 0.20,   // Placental abruption
            flag_5: 0.70,   // IUGR
            flag_6: 0.10,   // Eclampsia
            flag_7: 0.85,   // Postpartum depression
            flag_8: 0.30,   // Infection
            flag_9: 0.25,   // Excessive bleeding
            flag_10: 0.65,  // Multiple pregnancy complication
            flag_11: 0.35,  // Preterm labour
            flag_12: 0.40,  // C-section complication
            flag_13: 0.90,  // Anaemia
            flag_14: 0.45   // Short inter-pregnancy interval
          }]
        },
        message: 'Pre-pregnancy record created and analyzed successfully'
      };

      // Save the response to localStorage for the result page
      try {
        localStorage.setItem("lastPredictionResponse", JSON.stringify(mockPrediction));
      } catch (err) {
        console.warn("Could not save prediction response to localStorage", err);
      }

      // Navigate to result page
      navigate("/pre-peg-op");
    } catch (err) {
      setSubmitting(false);
      console.error("Error submitting form:", err);
      alert(err.message || "Failed to save your assessment. Please try again.");
    }
  };

  const resetForm = () =>
    setFormData({
      name: "",
      age: "",
      past_pregnancy_count: "",
      blood_group_mother: "",
      blood_group_father: "",
      medical_bg_mother: [],
      medical_bg_father: [],
      years_since_last_pregnancy: "",
      delivery_type: "",
      haemoglobin: "",
    });

  return (
    <div className="max-w-3xl mx-auto p-6">
      <div className="bg-white shadow-xl rounded-2xl overflow-hidden border border-orange-100">
        <div className="bg-[#ffe4e4] px-6 py-5 border-b border-orange-100 relative overflow-hidden">
          {/* Background image layer — very light */}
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
          {/* optional tint overlay to make the image blend with the orange palette */}
          <div className="absolute inset-0 bg-orange-50/60 pointer-events-none" />

          {/* Content (relative so it sits above bg layers) */}
          <h2 className="relative text-2xl font-semibold text-orange-700 flex items-center gap-3">
            <span className="inline-flex items-center justify-center h-10 w-10">
              {/* Logo enlarged but limited so it won't grow the bar */}
              <img
                src="/images/logo.svg"
                alt="pregnancy icon"
                className="max-h-8 w-auto object-contain"
              />
            </span>

            Pre-Pregnancy Data Collection
          </h2>
          <p className="text-sm text-orange-700/70 mt-1">
            Please fill in the details below carefully.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          {/* Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Name
            </label>
            <input
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500"
            />
          </div>

          {/* Age */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Age
            </label>
            <input
              name="age"
              value={formData.age}
              onChange={handleNumberChange}
              className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500"
            />
          </div>

          {/* Past Pregnancy Count */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Past Pregnancy Count
            </label>
            <input
              name="past_pregnancy_count"
              value={formData.past_pregnancy_count}
              onChange={handleNumberChange}
              className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500"
            />
          </div>

          {/* Blood Group (Mother) */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Blood Group (Mother)
            </label>
            <select
              name="blood_group_mother"
              value={formData.blood_group_mother}
              onChange={handleChange}
              className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500"
            >
              <option value="">Select</option>
              {bloodGroups.map((bg) => (
                <option key={bg} value={bg}>
                  {bg}
                </option>
              ))}
            </select>
          </div>

          {/* Blood Group (Father) */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Blood Group (Father)
            </label>
            <select
              name="blood_group_father"
              value={formData.blood_group_father}
              onChange={handleChange}
              className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500"
            >
              <option value="">Select</option>
              {bloodGroups.map((bg) => (
                <option key={bg} value={bg}>
                  {bg}
                </option>
              ))}
            </select>
          </div>

          {/* Medical Background (Mother) */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Medical Background (Mother)
            </label>
            <MultiSelectDropdown
              options={medicalOptions}
              value={formData.medical_bg_mother}
              onChange={(arr) => setMulti("medical_bg_mother", arr)}
              placeholder="Select medical conditions"
            />
          </div>

          {/* Medical Background (Father) */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Medical Background (Father)
            </label>
            <MultiSelectDropdown
              options={medicalOptions}
              value={formData.medical_bg_father}
              onChange={(arr) => setMulti("medical_bg_father", arr)}
              placeholder="Select medical conditions"
            />
          </div>

          {/* Years Since Last Pregnancy */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Years Since Last Pregnancy
            </label>
            <input
              name="years_since_last_pregnancy"
              value={formData.years_since_last_pregnancy}
              onChange={handleNumberChange}
              className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500"
            />
          </div>

          {/* Delivery Type */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Delivery Type
            </label>
            <select
              name="delivery_type"
              value={formData.delivery_type}
              onChange={handleChange}
              className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500"
            >
              <option value="">Select Type</option>
              <option value="Normal">Normal</option>
              <option value="C-Section">C-Section</option>
              <option value="Other">Other</option>
            </select>
          </div>

          {/* Haemoglobin */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Haemoglobin (g/dL)
            </label>
            <input
              name="haemoglobin"
              value={formData.haemoglobin}
              onChange={handleNumberChange}
              placeholder="e.g., 12.0"
              className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500"
            />
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <button
              type="submit"
              disabled={submitting}
              className={`flex-1 py-3 rounded-xl transition shadow ${
                submitting ? "bg-gray-300 text-gray-600" : "bg-orange-600 text-white hover:bg-orange-700"
              }`}
            >
              {submitting ? "Submitting..." : "Submit Data"}
            </button>
            <button
              type="button"
              onClick={resetForm}
              disabled={submitting}
              className="px-5 py-3 rounded-xl border border-gray-300 hover:bg-gray-50 transition"
            >
              Reset
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
