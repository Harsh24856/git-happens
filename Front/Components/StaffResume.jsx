// Components/StaffResume.jsx
import { useEffect, useMemo, useState } from "react";

const EMPTY_STAFF = {
  name: "",
  age: "",
  gender: "",
  apply_for: "",
  graduation_college: "",
  year_of_graduation: "",
  work_experience: "",
  previous_working_in: "",
  previous_working_as: "",
  ctc_before: "",
  ctc_expected: "",
};

export default function StaffResume({ initialData, onSave, asEditor = false, forceEdit }) {
  const [mode, setMode] = useState("edit");
  const [formData, setFormData] = useState(EMPTY_STAFF);

  // If used as editor, show view when data exists; otherwise start in edit with empty form
  useEffect(() => {
    if (!asEditor) return;
    if (initialData && Object.keys(initialData).length) {
      setMode("view");
    } else {
      setFormData({ ...EMPTY_STAFF });
      setMode("edit");
    }
  }, [asEditor, initialData, forceEdit]);

  // --- Staff roles (unchanged) ---
  const staffRoles = [
    "Registered Nurse",
    "ICU Nurse",
    "OT Nurse",
    "Nurse Practitioner",
    "Physician Assistant",
    "Lab Technician",
    "Radiology Technician",
    "Pharmacist",
    "Pharmacy Assistant",
    "Physiotherapist",
    "Dietician / Nutritionist",
    "Medical Social Worker",
    "Front Desk / Receptionist",
    "Medical Records Officer",
    "Billing Executive",
    "HR Executive",
    "Hospital Operations Executive",
    "Ward Boy / Attendant",
    "Housekeeping Supervisor",
    "Ambulance Driver",
  ];

  const currentYear = useMemo(() => new Date().getFullYear(), []);

  // --- Handlers ---
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleDigitsOnly = (e) => {
    const { name, value } = e.target;
    const cleaned = value.replace(/\D/g, "");
    setFormData((prev) => ({ ...prev, [name]: cleaned }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const required = [
      "name",
      "age",
      "gender",
      "graduation_college",
      "year_of_graduation",
      "previous_working_as",
    ];

    const missing = required.filter((k) => !String(formData[k] || "").trim());
    if (missing.length) {
      alert(`Please complete: ${missing.join(", ")}`);
      return;
    }

    const ageNum = Number(formData.age);
    const gradYear = Number(formData.year_of_graduation);

    if (ageNum < 18 || ageNum > 70) {
      alert("Please enter a valid age between 18 and 70.");
      return;
    }

    if (gradYear < 1970 || gradYear > currentYear) {
      alert(`Year of graduation must be between 1970 and ${currentYear}.`);
      return;
    }

    const payload = {
      ...formData,
      age: ageNum,
      year_of_graduation: gradYear,
      work_experience: formData.work_experience
        ? Number(formData.work_experience)
        : null,
      ctc_before: formData.ctc_before ? Number(formData.ctc_before) : null,
      ctc_expected: formData.ctc_expected ? Number(formData.ctc_expected) : null,
    };

    if (asEditor && onSave) {
      onSave(payload); // updates parent (resumes.staff)
      setMode("view");
    } else {
      // standalone apply-staff flow
      console.log("Submitted Staff Resume:", payload);
      alert("Staff resume submitted.");
    }
  };

  const startEdit = () => {
    setFormData(
      initialData && Object.keys(initialData).length
        ? { ...initialData }
        : { ...EMPTY_STAFF }
    );
    setMode("edit");
  };

  const resetForm = () => setFormData({ ...EMPTY_STAFF });

  // ---------- VIEW MODE (editor only) ----------
  if (asEditor && mode === "view") {
    const r = initialData || {};
    return (
      <div className="min-h-screen bg-gray-50 flex justify-center items-start py-12 px-4">
        <div className="w-full max-w-3xl bg-white rounded-2xl shadow-lg border border-green-100 overflow-hidden">
          <div className="bg-green-50 px-6 py-5 border-b border-green-100">
            <h2 className="text-2xl font-semibold text-green-700 text-center">
              Technical Staff Resume
            </h2>
          </div>

          <div className="p-6 space-y-6">
            <dl className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Field label="Full Name" value={r.name} />
              <Field label="Age" value={r.age} />
              <Field label="Gender" value={r.gender} />
              <Field label="Apply For Role" value={r.apply_for} />
              <Field label="Graduation College" value={r.graduation_college} />
              <Field label="Year of Graduation" value={r.year_of_graduation} />
              <Field label="Work Experience (years)" value={r.work_experience} />
              <Field label="Previous Working In" value={r.previous_working_in} />
              <Field label="Previous Working As" value={r.previous_working_as} />
              <Field label="CTC Before (₹)" value={r.ctc_before} />
              <Field label="CTC Expected (₹)" value={r.ctc_expected} />
            </dl>

            <div className="flex justify-end">
              <button
                onClick={startEdit}
                className="px-5 py-2.5 rounded-xl bg-green-600 text-white hover:bg-green-700"
              >
                Edit Resume
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ---------- EDIT MODE (shared by editor + standalone) ----------
  return (
    <div className="min-h-screen bg-gray-50 flex justify-center items-start py-12 px-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-3xl bg-white rounded-2xl shadow-lg border border-green-100 overflow-hidden"
      >
        {/* Header */}
        <div className="bg-green-50 px-6 py-5 border-b border-green-100">
          <h2 className="text-2xl font-semibold text-green-700 text-center">
            Technical Staff Resume
          </h2>
        </div>

        <div className="p-6 space-y-6">
          {/* Name and Age */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Labeled id="name" label="Full Name" required>
              <input
                id="name"
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500"
                required
              />
            </Labeled>

            <Labeled id="age" label="Age" required note="Digits only (18–70).">
              <input
                id="age"
                type="text"
                inputMode="numeric"
                pattern="[0-9]*"
                name="age"
                value={formData.age}
                onChange={handleDigitsOnly}
                className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500"
                required
              />
            </Labeled>
          </div>

          {/* Gender (new dropdown) */}
          <Labeled id="gender" label="Gender" required>
            <select
              id="gender"
              name="gender"
              value={formData.gender}
              onChange={handleChange}
              className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500"
              required
            >
              <option value="">Select Gender</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </select>
          </Labeled>

          {/* Apply For Role + Graduation college */}
          <div>
            <Labeled id="apply_for" label="Apply For Role" required>
              <input
                id="apply_for"
                list="staffRoles"
                name="apply_for"
                value={formData.apply_for}
                onChange={handleChange}
                className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500"
                required
              />
              <datalist id="staffRoles">
                {staffRoles.map((r) => (
                  <option key={r} value={r} />
                ))}
              </datalist>
            </Labeled>

            <Labeled
              id="graduation_college"
              label="Graduation College"
              required
            >
              <input
                id="graduation_college"
                type="text"
                name="graduation_college"
                value={formData.graduation_college}
                onChange={handleChange}
                className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500"
                required
              />
            </Labeled>
          </div>

          {/* Year of Graduation */}
          <Labeled
            id="year_of_graduation"
            label="Year of Graduation"
            required
            note={`Between 1970 and ${currentYear}.`}
          >
            <input
              id="year_of_graduation"
              type="text"
              inputMode="numeric"
              pattern="[0-9]*"
              name="year_of_graduation"
              value={formData.year_of_graduation}
              onChange={handleDigitsOnly}
              className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500"
              required
            />
          </Labeled>

          {/* Work Experience */}
          <Labeled id="work_experience" label="Work Experience (years)">
            <input
              id="work_experience"
              type="text"
              inputMode="numeric"
              pattern="[0-9]*"
              name="work_experience"
              value={formData.work_experience}
              onChange={handleDigitsOnly}
              className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500"
            />
          </Labeled>

          {/* Previous working in + Role (from staffRoles) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Labeled id="previous_working_in" label="Previous Working In">
              <input
                id="previous_working_in"
                type="text"
                name="previous_working_in"
                value={formData.previous_working_in}
                onChange={handleChange}
                className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500"
              />
            </Labeled>

            <Labeled
              id="previous_working_as"
              label="Previous Working As"
              required
            >
              <input
                id="previous_working_as"
                list="staffRoles"
                name="previous_working_as"
                value={formData.previous_working_as}
                onChange={handleChange}
                className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500"
                required
              />
              <datalist id="staffRoles">
                {staffRoles.map((r) => (
                  <option key={r} value={r} />
                ))}
              </datalist>
            </Labeled>
          </div>

          {/* CTC fields */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Labeled id="ctc_before" label="CTC Before (₹)">
              <input
                id="ctc_before"
                type="text"
                inputMode="numeric"
                pattern="[0-9]*"
                name="ctc_before"
                value={formData.ctc_before}
                onChange={handleDigitsOnly}
                className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500"
              />
              <p className="text-xs text-gray-500 mt-1">
                Digits only. Example: 360000 for ₹3 LPA.
              </p>
            </Labeled>

            <Labeled id="ctc_expected" label="CTC Expected (₹)">
              <input
                id="ctc_expected"
                type="text"
                inputMode="numeric"
                pattern="[0-9]*"
                name="ctc_expected"
                value={formData.ctc_expected}
                onChange={handleDigitsOnly}
                className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500"
              />
            </Labeled>
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <button
              type="submit"
              className="flex-1 bg-green-600 text-white py-3 rounded-xl hover:bg-green-700 transition shadow"
            >
              {asEditor ? "Save Resume" : "Submit Resume"}
            </button>

            {!asEditor && (
              <button
                type="button"
                onClick={resetForm}
                className="px-5 py-3 rounded-xl border border-gray-300 hover:bg-gray-50 transition"
              >
                Reset
              </button>
            )}

            {asEditor && initialData && Object.keys(initialData).length > 0 && (
              <button
                type="button"
                onClick={() => setMode("view")}
                className="px-5 py-3 rounded-xl border border-gray-300 hover:bg-gray-50 transition"
              >
                Cancel
              </button>
            )}
          </div>
        </div>
      </form>
    </div>
  );
}

/* ---------- Small helpers ---------- */
function Field({ label, value }) {
  return (
    <div>
      <dt className="text-gray-500 text-sm">{label}</dt>
      <dd className="font-medium">{value || "-"}</dd>
    </div>
  );
}
function Label({ children, htmlFor, required }) {
  return (
    <label
      htmlFor={htmlFor}
      className="block text-sm font-medium text-gray-700 mb-1"
    >
      {children} {required && <span className="text-red-500">*</span>}
    </label>
  );
}
function Labeled({ id, label, required, note, children }) {
  return (
    <div>
      <Label htmlFor={id} required={required}>
        {label}
      </Label>
      {children}
      {note && <p className="text-xs text-gray-500 mt-1">{note}</p>}
    </div>
  );
}
