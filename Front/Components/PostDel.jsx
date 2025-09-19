import { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";

/**
 * PostDel - Post-delivery data collection form
 * - Keeps same auth redirect behaviour as before
 * - Collects core post-delivery info that is useful for follow-up and risk assessment
 * - Navigates to /post-del-op after successful submission (adjust as needed)
 */
export default function PostDel({ user }) {
  // if user is undefined -> still loading
  if (user === undefined) return <div>Loading...</div>;

  // if user is null/false -> redirect to signin
  if (!user) return <Navigate to="/signin" replace />;

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    mother_name: "",
    mother_age: "",
    contact_number: "",
    baby_name: "",
    baby_sex: "",
    delivery_date: "",
    delivery_place: "",
    delivery_type: "", // Normal / C-Section / Assisted
    maternal_complications: "None",
    baby_complications: "None",
    baby_weight_kg: "",
    apgar_1: "",
    apgar_5: "",
    breastfeeding_initiation: "", // Within 1 hr / 1-24 hr / Not started
    postpartum_bleeding: "None", // None / Mild / Severe
    infection_signs: "None",
    maternal_bp: "", // e.g., 120/80
    maternal_temp_c: "", // e.g., 37.0
    haemoglobin_gdl: "",
    immunizations_given: "", // e.g., BCG, OPV
    referral_required: "No", // Yes / No
    follow_up_days: "", // number of days recommended until next visit
    notes: "",
    location: "",
  });

  // Options
  const sexOptions = ["Male", "Female", "Other"];
  const deliveryTypeOptions = ["Normal", "C-Section", "Assisted", "Other"];
  const complicationOptions = [
    "None",
    "PPH (Postpartum hemorrhage)",
    "Preeclampsia/Hypertension",
    "Infection",
    "Retained placenta",
    "Other",
  ];
  const breastfeedingOptions = ["Within 1 hour", "1-24 hours", "Not started"];
  const bleedingOptions = ["None", "Mild", "Severe"];
  const yesNo = ["No", "Yes"];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((p) => ({ ...p, [name]: value }));
  };

  // Only allow digits (and decimal) for numeric fields - keeps simple
  const handleNumberChange = (e) => {
    const { name, value } = e.target;
    // allow digits and dot for decimals
    const cleaned = value.replace(/[^0-9.]/g, "");
    setFormData((p) => ({ ...p, [name]: cleaned }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // basic required fields for safe record
    const required = [
      "mother_name",
      "delivery_date",
      "baby_weight_kg",
      "apgar_1",
      "apgar_5",
      "breastfeeding_initiation",
    ];
    const missing = required.filter((k) => !formData[k]?.toString().trim());
    if (missing.length) {
      alert(`Please complete: ${missing.join(", ")}`);
      return;
    }

    // convert some numeric fields to numbers if needed
    const payload = {
      ...formData,
      baby_weight_kg: formData.baby_weight_kg ? Number(formData.baby_weight_kg) : null,
      apgar_1: formData.apgar_1 ? Number(formData.apgar_1) : null,
      apgar_5: formData.apgar_5 ? Number(formData.apgar_5) : null,
      haemoglobin_gdl: formData.haemoglobin_gdl ? Number(formData.haemoglobin_gdl) : null,
      follow_up_days: formData.follow_up_days ? Number(formData.follow_up_days) : null,
    };

    console.log("Post-delivery form submitted:", payload);

    // TODO: send payload to backend endpoint
    // try {
    //   const res = await fetch("/api/post-delivery", {
    //     method: "POST",
    //     headers: { "Content-Type": "application/json" },
    //     body: JSON.stringify(payload),
    //   });
    //   if (!res.ok) throw new Error("Failed to submit");
    // } catch (err) {
    //   console.error(err);
    //   alert("Failed to submit. Try again.");
    //   return;
    // }

    // Navigate after success (or replace with a success screen)
    navigate("/post-del-op");
  };

  const resetForm = () =>
    setFormData({
      mother_name: "",
      mother_age: "",
      contact_number: "",
      baby_name: "",
      baby_sex: "",
      delivery_date: "",
      delivery_place: "",
      delivery_type: "",
      maternal_complications: "None",
      baby_complications: "None",
      baby_weight_kg: "",
      apgar_1: "",
      apgar_5: "",
      breastfeeding_initiation: "",
      postpartum_bleeding: "None",
      infection_signs: "None",
      maternal_bp: "",
      maternal_temp_c: "",
      haemoglobin_gdl: "",
      immunizations_given: "",
      referral_required: "No",
      follow_up_days: "",
      notes: "",
      location: "",
    });

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="bg-white shadow-xl rounded-2xl overflow-hidden border border-gray-100">
        <div className="bg-orange-50 px-6 py-5 border-b border-orange-100">
          <h2 className="text-2xl font-semibold text-orange-700 flex items-center gap-2">
            🍼 Post-Delivery Data Collection
          </h2>
          <p className="text-sm text-orange-700/70 mt-1">
            Record delivery outcomes and immediate postpartum observations.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="p-6 grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Mother name */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Mother's Name</label>
            <input
              name="mother_name"
              value={formData.mother_name}
              onChange={handleChange}
              className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-400"
              type="text"
              required
            />
          </div>

          {/* Mother age */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Mother's Age</label>
            <input
              name="mother_age"
              value={formData.mother_age}
              onChange={handleNumberChange}
              className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-400"
              type="text"
              placeholder="years"
            />
          </div>

          {/* Contact */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Contact Number</label>
            <input
              name="contact_number"
              value={formData.contact_number}
              onChange={handleNumberChange}
              className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-400"
              type="text"
              placeholder="digits only"
            />
          </div>

          {/* Location */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Location (village/area)</label>
            <input
              name="location"
              value={formData.location}
              onChange={handleChange}
              className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-400"
              type="text"
            />
          </div>

          {/* Baby name */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Baby's Name</label>
            <input
              name="baby_name"
              value={formData.baby_name}
              onChange={handleChange}
              className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-400"
              type="text"
            />
          </div>

          {/* Baby sex */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Baby Sex</label>
            <select
              name="baby_sex"
              value={formData.baby_sex}
              onChange={handleChange}
              className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-400"
            >
              <option value="">Select</option>
              {sexOptions.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>

          {/* Delivery date */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Delivery Date</label>
            <input
              name="delivery_date"
              value={formData.delivery_date}
              onChange={handleChange}
              className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-400"
              type="date"
              required
            />
          </div>

          {/* Delivery place */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Delivery Place</label>
            <input
              name="delivery_place"
              value={formData.delivery_place}
              onChange={handleChange}
              className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-400"
              type="text"
              placeholder="Hospital / Home / Clinic"
            />
          </div>

          {/* Delivery type */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Delivery Type</label>
            <select
              name="delivery_type"
              value={formData.delivery_type}
              onChange={handleChange}
              className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-400"
            >
              <option value="">Select</option>
              {deliveryTypeOptions.map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>
          </div>

          {/* Maternal complications */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Maternal Complications</label>
            <select
              name="maternal_complications"
              value={formData.maternal_complications}
              onChange={handleChange}
              className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-400"
            >
              {complicationOptions.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          {/* Baby complications */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Baby Complications</label>
            <select
              name="baby_complications"
              value={formData.baby_complications}
              onChange={handleChange}
              className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-400"
            >
              {complicationOptions.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          {/* Baby weight */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Baby Weight (kg)</label>
            <input
              name="baby_weight_kg"
              value={formData.baby_weight_kg}
              onChange={handleNumberChange}
              className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-400"
              type="text"
              placeholder="e.g., 3.2"
              required
            />
          </div>

          {/* Apgar 1 */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Apgar (1 min)</label>
            <input
              name="apgar_1"
              value={formData.apgar_1}
              onChange={handleNumberChange}
              className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-400"
              type="text"
              placeholder="0-10"
              required
            />
          </div>

          {/* Apgar 5 */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Apgar (5 min)</label>
            <input
              name="apgar_5"
              value={formData.apgar_5}
              onChange={handleNumberChange}
              className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-400"
              type="text"
              placeholder="0-10"
              required
            />
          </div>

          {/* Breastfeeding initiation */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Breastfeeding Initiation</label>
            <select
              name="breastfeeding_initiation"
              value={formData.breastfeeding_initiation}
              onChange={handleChange}
              className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-400"
              required
            >
              <option value="">Select</option>
              {breastfeedingOptions.map((o) => (
                <option key={o} value={o}>
                  {o}
                </option>
              ))}
            </select>
          </div>

          {/* Postpartum bleeding */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Postpartum Bleeding</label>
            <select
              name="postpartum_bleeding"
              value={formData.postpartum_bleeding}
              onChange={handleChange}
              className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-400"
            >
              {bleedingOptions.map((b) => (
                <option key={b} value={b}>
                  {b}
                </option>
              ))}
            </select>
          </div>

          {/* Infection signs */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Infection Signs</label>
            <select
              name="infection_signs"
              value={formData.infection_signs}
              onChange={handleChange}
              className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-400"
            >
              <option value="None">None</option>
              <option value="Fever">Fever</option>
              <option value="Wound infection">Wound infection</option>
              <option value="Other">Other</option>
            </select>
          </div>

          {/* Maternal BP */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Maternal BP (e.g., 120/80)</label>
            <input
              name="maternal_bp"
              value={formData.maternal_bp}
              onChange={handleChange}
              className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-400"
              type="text"
            />
          </div>

          {/* Maternal temp */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Maternal Temp (°C)</label>
            <input
              name="maternal_temp_c"
              value={formData.maternal_temp_c}
              onChange={handleNumberChange}
              className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-400"
              type="text"
              placeholder="e.g., 37.0"
            />
          </div>

          {/* Haemoglobin */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Haemoglobin (g/dL)</label>
            <input
              name="haemoglobin_gdl"
              value={formData.haemoglobin_gdl}
              onChange={handleNumberChange}
              className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-400"
              type="text"
              placeholder="e.g., 11.5"
            />
          </div>

          {/* Immunizations */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Immunizations Given</label>
            <input
              name="immunizations_given"
              value={formData.immunizations_given}
              onChange={handleChange}
              className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-400"
              type="text"
              placeholder="e.g., BCG, OPV"
            />
          </div>

          {/* Referral required */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Referral Required</label>
            <select
              name="referral_required"
              value={formData.referral_required}
              onChange={handleChange}
              className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-400"
            >
              {yesNo.map((y) => (
                <option key={y} value={y}>
                  {y}
                </option>
              ))}
            </select>
          </div>

          {/* Follow-up days */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Recommended Follow-up (days)</label>
            <input
              name="follow_up_days"
              value={formData.follow_up_days}
              onChange={handleNumberChange}
              className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-400"
              type="text"
              placeholder="e.g., 7"
            />
          </div>

          {/* Notes (full width) */}
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1">Notes / Observations</label>
            <textarea
              name="notes"
              value={formData.notes}
              onChange={handleChange}
              rows={4}
              className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-400"
              placeholder="Any other observations, referrals, or instructions"
            />
          </div>

          {/* Actions */}
          <div className="md:col-span-2 flex flex-col sm:flex-row gap-3 pt-2">
            <button type="submit" className="flex-1 bg-orange-600 text-white py-3 rounded-xl hover:bg-orange-700 transition shadow">
              Submit Record
            </button>
            <button type="button" onClick={resetForm} className="px-5 py-3 rounded-xl border border-gray-300 hover:bg-gray-50 transition">
              Reset
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
