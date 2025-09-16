import { useState } from "react";
import { Navigate } from "react-router-dom";

export default function PrePeg({ user }) {
  if (!user) return <Navigate to="/signin" replace />;

  const [formData, setFormData] = useState({
    name: "",
    age: "",
    past_pregnancy_count: "",
    blood_group_mother: "",
    blood_group_father: "",
    medical_bg_mother: "None",   // new
    medical_bg_father: "None",   // new
    date_of_first_pregnancy: "",
    delivery_type: "",
    haemoglobin: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleNumberChange = (e) => {
    const { name, value } = e.target;
    const cleaned = value.replace(/\D/g, ""); // digits only
    setFormData((prev) => ({ ...prev, [name]: cleaned }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const required = ["name", "age", "blood_group_mother", "blood_group_father"];
    const missing = required.filter((k) => !formData[k]?.trim());
    if (missing.length) {
      alert(`Please complete: ${missing.join(", ")}`);
      return;
    }

    console.log("Pre-pregnancy form submitted:", formData);

    // TODO: connect to backend
    // try {
    //   const res = await fetch("/api/pre-pregnancy", {
    //     method: "POST",
    //     headers: { "Content-Type": "application/json" },
    //     body: JSON.stringify(formData),
    //   });
    //   if (!res.ok) throw new Error("Failed to submit");
    //   alert("Data submitted successfully.");
    // } catch (err) {
    //   console.error(err);
    //   alert("Something went wrong. Please try again.");
    // }
  };

  const resetForm = () =>
    setFormData({
      name: "",
      age: "",
      past_pregnancy_count: "",
      blood_group_mother: "",
      blood_group_father: "",
      medical_bg_mother: "None",
      medical_bg_father: "None",
      date_of_first_pregnancy: "",
      delivery_type: "",
      haemoglobin: "",
    });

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

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="bg-white shadow-xl rounded-2xl overflow-hidden border border-blue-100">
        <div className="bg-blue-50 px-6 py-5 border-b border-blue-100">
          <h2 className="text-2xl font-semibold text-blue-700 flex items-center gap-2">
            <span>🧾</span> Pre-Pregnancy Data Collection
          </h2>
          <p className="text-sm text-blue-700/70 mt-1">
            Please fill in the details below carefully.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="p-6 grid grid-cols-1 md:grid-cols-2 gap-5"
        >
          {/* Name */}
          <div>
            <label
              htmlFor="name"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Name <span className="text-red-500">*</span>
            </label>
            <input
              id="name"
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          {/* Age */}
          <div>
            <label
              htmlFor="age"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Age <span className="text-red-500">*</span>
            </label>
            <input
              id="age"
              type="text"
              name="age"
              value={formData.age}
              onChange={handleNumberChange}
              className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          {/* Past Pregnancy Count */}
          <div>
            <label
              htmlFor="past_pregnancy_count"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Past Pregnancy Count
            </label>
            <input
              id="past_pregnancy_count"
              type="text"
              name="past_pregnancy_count"
              value={formData.past_pregnancy_count}
              onChange={handleNumberChange}
              className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Blood Group (Mother) */}
          <div>
            <label
              htmlFor="blood_group_mother"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Blood Group (Mother) <span className="text-red-500">*</span>
            </label>
            <input
              id="blood_group_mother"
              type="text"
              name="blood_group_mother"
              value={formData.blood_group_mother}
              onChange={handleChange}
              placeholder="e.g., A+, O-"
              className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          {/* Blood Group (Father) */}
          <div>
            <label
              htmlFor="blood_group_father"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Blood Group (Father) <span className="text-red-500">*</span>
            </label>
            <input
              id="blood_group_father"
              type="text"
              name="blood_group_father"
              value={formData.blood_group_father}
              onChange={handleChange}
              placeholder="e.g., A+, O-"
              className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          {/* Medical Background (Mother) */}
          <div>
            <label
              htmlFor="medical_bg_mother"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Medical Background (Mother)
            </label>
            <select
              id="medical_bg_mother"
              name="medical_bg_mother"
              value={formData.medical_bg_mother}
              onChange={handleChange}
              className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500"
            >
              {medicalOptions.map((opt, idx) => (
                <option key={idx} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>

          {/* Medical Background (Father) */}
          <div>
            <label
              htmlFor="medical_bg_father"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Medical Background (Father)
            </label>
            <select
              id="medical_bg_father"
              name="medical_bg_father"
              value={formData.medical_bg_father}
              onChange={handleChange}
              className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500"
            >
              {medicalOptions.map((opt, idx) => (
                <option key={idx} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>

          {/* Date of First Pregnancy */}
          <div>
            <label
              htmlFor="date_of_first_pregnancy"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Date of First Pregnancy
            </label>
            <input
              id="date_of_first_pregnancy"
              type="date"
              name="date_of_first_pregnancy"
              value={formData.date_of_first_pregnancy}
              onChange={handleChange}
              className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Delivery Type */}
          <div>
            <label
              htmlFor="delivery_type"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Delivery Type
            </label>
            <select
              id="delivery_type"
              name="delivery_type"
              value={formData.delivery_type}
              onChange={handleChange}
              className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Select Type</option>
              <option value="Normal">Normal</option>
              <option value="C-Section">C-Section</option>
              <option value="Other">Other</option>
            </select>
          </div>

          {/* Haemoglobin */}
          <div>
            <label
              htmlFor="haemoglobin"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Haemoglobin (g/dL)
            </label>
            <input
              id="haemoglobin"
              type="text"
              name="haemoglobin"
              value={formData.haemoglobin}
              onChange={handleNumberChange}
              placeholder="e.g., 12"
              className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Actions */}
          <div className="md:col-span-2 flex flex-col sm:flex-row gap-3 pt-2">
            <button
              type="submit"
              className="flex-1 bg-blue-600 text-white py-3 rounded-xl hover:bg-blue-700 transition shadow"
            >
              Submit Data
            </button>
            <button
              type="button"
              onClick={resetForm}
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
