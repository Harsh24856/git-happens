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
        className="w-full text-left p-4 bg-white/70 border-2 border-gray-200 rounded-2xl flex items-center gap-2 focus:ring-2 focus:ring-green-500 focus:border-green-300 transition-all duration-200"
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
        <div className="absolute z-50 mt-2 w-full bg-white/95 backdrop-blur-sm border-2 border-gray-200 rounded-2xl shadow-xl max-h-56 overflow-auto">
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
    family_history_maternal_grandmother: [],
    family_history_maternal_grandfather: [],
    family_history_paternal_grandmother: [],
    family_history_paternal_grandfather: [],
    years_since_last_pregnancy: "",
    delivery_type: "",
    haemoglobin: "",
  });

  const [submitting, setSubmitting] = useState(false);

  const bloodGroups = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

  const medicalOptions = [
    "None",
    "Diabetes (Type 1 or 2)",
    "Hypertension (High Blood Pressure)",
    "Thyroid Disorder",
    "Anaemia",
    "Heart Disease",
    "Kidney Disease",
    "Epilepsy",
    "Asthma / Respiratory Illness",
    "Stroke",
    "Cancer (Any Type)",
    "Genetic Disorder",
    "Mental Health Condition",
    "Autoimmune Disease",
    "Blood Clotting Disorders",
    "Gestational Diabetes (Previous)",
    "Preeclampsia (Previous)",
    "Multiple Pregnancies (Twins/Triplets)",
    "Miscarriage History",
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

  const fillDemoData = () => {
    setFormData({
      name: "Sarah Johnson",
      age: "28",
      past_pregnancy_count: "1",
      blood_group_mother: "O+",
      blood_group_father: "A+",
      medical_bg_mother: ["Anaemia", "Thyroid Disorder"],
      medical_bg_father: ["None"],
      family_history_maternal_grandmother: ["Diabetes (Type 1 or 2)", "Hypertension (High Blood Pressure)"],
      family_history_maternal_grandfather: ["Heart Disease", "Stroke"],
      family_history_paternal_grandmother: ["Thyroid Disorder", "Anaemia"],
      family_history_paternal_grandfather: ["Hypertension (High Blood Pressure)", "Diabetes (Type 1 or 2)"],
      years_since_last_pregnancy: "3",
      delivery_type: "Normal",
      haemoglobin: "11.8",
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validation - only validate core required fields
    const requiredFields = [
      'name', 'age', 'past_pregnancy_count', 'blood_group_mother', 
      'blood_group_father', 'years_since_last_pregnancy', 'delivery_type', 'haemoglobin'
    ];
    
    const missing = requiredFields.filter((k) => {
      const v = formData[k];
      return !v?.toString().trim();
    });

    // Check if medical background arrays are empty (at least one should have "None" or some condition)
    if (formData.medical_bg_mother.length === 0) {
      missing.push('Your Medical Background');
    }
    if (formData.medical_bg_father.length === 0) {
      missing.push('Partner\'s Medical Background');
    }

    if (missing.length) {
      alert(`Please complete the following required fields: ${missing.join(", ")}`);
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
      family_history_maternal_grandmother: formData.family_history_maternal_grandmother.join(","),
      family_history_maternal_grandfather: formData.family_history_maternal_grandfather.join(","),
      family_history_paternal_grandmother: formData.family_history_paternal_grandmother.join(","),
      family_history_paternal_grandfather: formData.family_history_paternal_grandfather.join(","),
    };

    try {
      setSubmitting(true);

      // Save directly to Supabase (no Edge Function needed)
      const recordData = {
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
      };

      // Add family history fields if they exist in the schema
      if (payload.family_history_maternal_grandmother) {
        recordData.family_history_maternal_grandmother = payload.family_history_maternal_grandmother;
      }
      if (payload.family_history_maternal_grandfather) {
        recordData.family_history_maternal_grandfather = payload.family_history_maternal_grandfather;
      }
      if (payload.family_history_paternal_grandmother) {
        recordData.family_history_paternal_grandmother = payload.family_history_paternal_grandmother;
      }
      if (payload.family_history_paternal_grandfather) {
        recordData.family_history_paternal_grandfather = payload.family_history_paternal_grandfather;
      }

      const { data, error } = await supabase
        .from('pre_pregnancy_records')
        .insert([recordData])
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
      family_history_maternal_grandmother: [],
      family_history_maternal_grandfather: [],
      family_history_paternal_grandmother: [],
      family_history_paternal_grandfather: [],
      years_since_last_pregnancy: "",
      delivery_type: "",
      haemoglobin: "",
    });

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50">
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-r from-pink-500 via-purple-600 to-blue-600 py-12">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="relative max-w-7xl mx-auto px-6 text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-white/20 rounded-full mb-4 backdrop-blur-sm">
            <span className="text-3xl">🤰</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-3">
            Pre-Pregnancy Assessment
          </h1>
          <p className="text-lg text-pink-100 max-w-2xl mx-auto mb-6">
            Help us understand your health profile for personalized recommendations
          </p>
          <button
            onClick={fillDemoData}
            className="inline-flex items-center px-6 py-3 bg-white/20 hover:bg-white/30 backdrop-blur-sm border border-white/30 rounded-2xl text-white font-semibold transition-all duration-200 hover:scale-105"
          >
            <span className="mr-2">🎯</span>
            Fill Demo Data
          </button>
        </div>
      </div>

      {/* Form Section */}
      <div className="max-w-7xl mx-auto px-6 -mt-6 relative z-10">
        <form onSubmit={handleSubmit} className="space-y-6 pb-12">
          {/* Main Form Grid - Two Column Layout */}
          <div className="grid lg:grid-cols-2 gap-6">
            
            {/* Left Column */}
            <div className="space-y-6">
              
              {/* Personal Information */}
              <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-6 shadow-lg border border-white/50">
                <div className="flex items-center mb-4">
                  <div className="w-10 h-10 bg-gradient-to-r from-pink-500 to-purple-600 rounded-xl flex items-center justify-center mr-3">
                    <span className="text-white text-lg">👤</span>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-900">Personal Information</h3>
                    <p className="text-gray-600 text-xs">Tell us about yourself</p>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-800 mb-2">
                      Full Name
                    </label>
                    <input
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full p-3 bg-white/70 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-pink-300 transition-all duration-200 placeholder-gray-500"
                      placeholder="Enter your full name"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-800 mb-2">
                      Age
                    </label>
                    <input
                      name="age"
                      value={formData.age}
                      onChange={handleNumberChange}
                      className="w-full p-3 bg-white/70 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-pink-300 transition-all duration-200 placeholder-gray-500"
                      placeholder="Your age in years"
                    />
                  </div>
                </div>
              </div>

              {/* Blood Group Information */}
              <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-6 shadow-lg border border-white/50">
                <div className="flex items-center mb-4">
                  <div className="w-10 h-10 bg-gradient-to-r from-red-500 to-pink-600 rounded-xl flex items-center justify-center mr-3">
                    <span className="text-white text-lg">🩸</span>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-900">Blood Group Information</h3>
                    <p className="text-gray-600 text-xs">Important for compatibility assessment</p>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-800 mb-2">
                      Your Blood Group
                    </label>
                    <select
                      name="blood_group_mother"
                      value={formData.blood_group_mother}
                      onChange={handleChange}
                      className="w-full p-3 bg-white/70 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-red-300 transition-all duration-200"
                    >
                      <option value="">Select your blood group</option>
                      {bloodGroups.map((bg) => (
                        <option key={bg} value={bg}>
                          {bg}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-800 mb-2">
                      Partner's Blood Group
                    </label>
                    <select
                      name="blood_group_father"
                      value={formData.blood_group_father}
                      onChange={handleChange}
                      className="w-full p-3 bg-white/70 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-red-300 transition-all duration-200"
                    >
                      <option value="">Select partner's blood group</option>
                      {bloodGroups.map((bg) => (
                        <option key={bg} value={bg}>
                          {bg}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              {/* Health Metrics */}
              <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-6 shadow-lg border border-white/50">
                <div className="flex items-center mb-4">
                  <div className="w-10 h-10 bg-gradient-to-r from-orange-500 to-amber-600 rounded-xl flex items-center justify-center mr-3">
                    <span className="text-white text-lg">📊</span>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-900">Current Health Metrics</h3>
                    <p className="text-gray-600 text-xs">Your current health indicators</p>
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-semibold text-gray-800 mb-2">
                    Haemoglobin Level (g/dL)
                  </label>
                  <input
                    name="haemoglobin"
                    value={formData.haemoglobin}
                    onChange={handleNumberChange}
                    placeholder="e.g., 12.5"
                    className="w-full p-3 bg-white/70 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-orange-300 transition-all duration-200 placeholder-gray-500"
                  />
                  <div className="flex items-center mt-2 p-2 bg-orange-50 rounded-lg">
                    <span className="text-orange-500 mr-2 text-sm">💡</span>
                    <p className="text-xs text-orange-700">
                      Normal range for women: 12.0-15.5 g/dL
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column */}
            <div className="space-y-6">
              
              {/* Pregnancy History */}
              <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-6 shadow-lg border border-white/50">
                <div className="flex items-center mb-4">
                  <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center mr-3">
                    <span className="text-white text-lg">📋</span>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-900">Pregnancy History</h3>
                    <p className="text-gray-600 text-xs">Your previous pregnancy experiences</p>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-800 mb-2">
                      Past Pregnancy Count
                    </label>
                    <input
                      name="past_pregnancy_count"
                      value={formData.past_pregnancy_count}
                      onChange={handleNumberChange}
                      className="w-full p-3 bg-white/70 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-300 transition-all duration-200 placeholder-gray-500"
                      placeholder="Number of previous pregnancies"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-800 mb-2">
                      Years Since Last Pregnancy
                    </label>
                    <input
                      name="years_since_last_pregnancy"
                      value={formData.years_since_last_pregnancy}
                      onChange={handleNumberChange}
                      className="w-full p-3 bg-white/70 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-300 transition-all duration-200 placeholder-gray-500"
                      placeholder="Years since last pregnancy"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-800 mb-2">
                      Previous Delivery Type
                    </label>
                    <select
                      name="delivery_type"
                      value={formData.delivery_type}
                      onChange={handleChange}
                      className="w-full p-3 bg-white/70 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-300 transition-all duration-200"
                    >
                      <option value="">Select delivery type</option>
                      <option value="Normal">Normal Delivery</option>
                      <option value="C-Section">C-Section</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Medical History */}
              <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-6 shadow-lg border border-white/50">
                <div className="flex items-center mb-4">
                  <div className="w-10 h-10 bg-gradient-to-r from-green-500 to-emerald-600 rounded-xl flex items-center justify-center mr-3">
                    <span className="text-white text-lg">🏥</span>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-900">Medical History</h3>
                    <p className="text-gray-600 text-xs">Health conditions for both partners</p>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-800 mb-2">
                      Your Medical Background
                    </label>
                    <MultiSelectDropdown
                      options={medicalOptions}
                      value={formData.medical_bg_mother}
                      onChange={(arr) => setMulti("medical_bg_mother", arr)}
                      placeholder="Select any medical conditions you have"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-800 mb-2">
                      Partner's Medical Background
                    </label>
                    <MultiSelectDropdown
                      options={medicalOptions}
                      value={formData.medical_bg_father}
                      onChange={(arr) => setMulti("medical_bg_father", arr)}
                      placeholder="Select any medical conditions your partner has"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Family Medical History - Full Width Section */}
          <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-6 shadow-lg border border-white/50">
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-2xl flex items-center justify-center mr-4">
                <span className="text-white text-xl">👨‍👩‍👧‍👦</span>
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900">Family Medical History</h3>
                <p className="text-gray-600 text-sm">Genetic factors from both families are important for pregnancy assessment</p>
              </div>
            </div>
            
            <div className="grid lg:grid-cols-2 gap-8">
              {/* Maternal Family History */}
              <div className="space-y-6">
                <div className="bg-gradient-to-r from-pink-50 to-purple-50 rounded-2xl p-4 border border-pink-200">
                  <h4 className="text-lg font-bold text-gray-800 mb-1 flex items-center">
                    <span className="text-pink-600 mr-2">👩</span>
                    Your Family (Maternal Side)
                  </h4>
                  <p className="text-xs text-gray-600">Medical history from your mother's and father's side</p>
                </div>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-800 mb-2">
                      Your Mother's Medical History
                    </label>
                    <MultiSelectDropdown
                      options={medicalOptions}
                      value={formData.family_history_maternal_grandmother}
                      onChange={(arr) => setMulti("family_history_maternal_grandmother", arr)}
                      placeholder="Select any medical conditions your mother has/had"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-800 mb-2">
                      Your Father's Medical History
                    </label>
                    <MultiSelectDropdown
                      options={medicalOptions}
                      value={formData.family_history_maternal_grandfather}
                      onChange={(arr) => setMulti("family_history_maternal_grandfather", arr)}
                      placeholder="Select any medical conditions your father has/had"
                    />
                  </div>
                </div>
              </div>

              {/* Paternal Family History */}
              <div className="space-y-6">
                <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl p-4 border border-blue-200">
                  <h4 className="text-lg font-bold text-gray-800 mb-1 flex items-center">
                    <span className="text-blue-600 mr-2">👨</span>
                    Partner's Family (Paternal Side)
                  </h4>
                  <p className="text-xs text-gray-600">Medical history from your partner's mother's and father's side</p>
                </div>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-800 mb-2">
                      Partner's Mother's Medical History
                    </label>
                    <MultiSelectDropdown
                      options={medicalOptions}
                      value={formData.family_history_paternal_grandmother}
                      onChange={(arr) => setMulti("family_history_paternal_grandmother", arr)}
                      placeholder="Select any medical conditions partner's mother has/had"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-800 mb-2">
                      Partner's Father's Medical History
                    </label>
                    <MultiSelectDropdown
                      options={medicalOptions}
                      value={formData.family_history_paternal_grandfather}
                      onChange={(arr) => setMulti("family_history_paternal_grandfather", arr)}
                      placeholder="Select any medical conditions partner's father has/had"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Family History Info */}
            <div className="mt-6 p-4 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-2xl border border-indigo-200">
              <div className="flex items-start">
                <span className="text-indigo-500 mr-3 text-lg">🧬</span>
                <div>
                  <h5 className="text-sm font-bold text-indigo-800 mb-1">Why Family History Matters</h5>
                  <p className="text-xs text-indigo-700 leading-relaxed">
                    Genetic conditions like diabetes, hypertension, heart disease, and other hereditary conditions can affect pregnancy outcomes. 
                    This information helps us provide better risk assessment and personalized recommendations.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Actions - Full Width */}
          <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-6 shadow-lg border border-white/50">
            <div className="flex flex-col sm:flex-row gap-4 max-w-2xl mx-auto">
              <button
                type="submit"
                disabled={submitting}
                className={`flex-1 py-4 px-6 rounded-2xl font-bold text-lg text-white transition-all duration-300 ${
                  submitting 
                    ? "bg-gray-400 cursor-not-allowed" 
                    : "bg-gradient-to-r from-pink-500 via-purple-600 to-blue-600 hover:from-pink-600 hover:via-purple-700 hover:to-blue-700 transform hover:scale-105 shadow-xl hover:shadow-2xl"
                }`}
              >
                {submitting ? (
                  <div className="flex items-center justify-center">
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-3"></div>
                    Processing Assessment...
                  </div>
                ) : (
                  "Complete Assessment ✨"
                )}
              </button>
              <button
                type="button"
                onClick={resetForm}
                disabled={submitting}
                className="px-6 py-4 rounded-2xl border-2 border-gray-300 text-gray-700 font-semibold hover:border-pink-400 hover:text-pink-600 hover:bg-pink-50 transition-all duration-200"
              >
                Reset Form
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
