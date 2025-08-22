import { useMemo, useState } from "react";

export default function StaffResume() {
  const [formData, setFormData] = useState({
    name: "",
    age: "",
    graduation_college: "",
    year_of_graduation: "",
    work_experience: "",
    previous_working_in: "",
    previous_working_as: "", // we'll map this to staff roles
    ctc_before: "",
    ctc_expected: "",
  });

  // --- Staff roles (same set as used earlier) ---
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

  const handleSubmit = async (e) => {
    e.preventDefault();

    const required = [
      "name",
      "age",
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
      work_experience: formData.work_experience ? Number(formData.work_experience) : null,
      ctc_before: formData.ctc_before ? Number(formData.ctc_before) : null,
      ctc_expected: formData.ctc_expected ? Number(formData.ctc_expected) : null,
    };

    console.log("Submitted Staff Resume:", payload);

    // Example POST
    // await fetch('/api/resume/staff', {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify(payload)
    // });
  };

  const resetForm = () =>
    setFormData({
      name: "",
      age: "",
      apply_for: "",
      graduation_college: "",
      year_of_graduation: "",
      work_experience: "",
      previous_working_in: "",
      previous_working_as: "",
      ctc_before: "",
      ctc_expected: "",
    });

  return (
    <div className="min-h-screen bg-gray-50 flex justify-center items-start py-12 px-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-3xl bg-white rounded-2xl shadow-lg border border-green-100 overflow-hidden"
      >
        {/* Header */}
        <div className="bg-green-50 px-6 py-5 border-b border-green-100">
          <h2 className="text-2xl font-semibold text-green-700 text-center">Technical Staff Resume</h2>
        </div>

        <div className="p-6 space-y-6">
          {/* Name and Age */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Full Name <span className="text-red-500">*</span></label>
              <input
                id="name"
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500"
                required
              />
            </div>
            <div>
              <label htmlFor="age" className="block text-sm font-medium text-gray-700 mb-1">Age <span className="text-red-500">*</span></label>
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
              <p className="text-xs text-gray-500 mt-1">Digits only (18–70).</p>
            </div>
          </div>
          
          {/* Graduation college */}
          <div>
            <div>
              <label htmlFor="apply_for" className="block text-sm font-medium text-gray-700 mb-1">Apply For Role <span className="text-red-500">*</span></label>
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
            </div>
            <label htmlFor="graduation_college" className="block text-sm font-medium text-gray-700 mb-1">Graduation College <span className="text-red-500">*</span></label>
            <input
              id="graduation_college"
              type="text"
              name="graduation_college"
              value={formData.graduation_college}
              onChange={handleChange}
              className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500"
              required
            />
          </div>

          {/* Year of Graduation */}
          <div>
            <label htmlFor="year_of_graduation" className="block text-sm font-medium text-gray-700 mb-1">Year of Graduation <span className="text-red-500">*</span></label>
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
            <p className="text-xs text-gray-500 mt-1">Between 1970 and {currentYear}.</p>
          </div>

          {/* Work Experience */}
          <div>
            <label htmlFor="work_experience" className="block text-sm font-medium text-gray-700 mb-1">Work Experience (years)</label>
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
          </div>

          {/* Previous working in + Role (from staffRoles) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="previous_working_in" className="block text-sm font-medium text-gray-700 mb-1">Previous Working In</label>
              <input
                id="previous_working_in"
                type="text"
                name="previous_working_in"
                value={formData.previous_working_in}
                onChange={handleChange}
                className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>

            <div>
              <label htmlFor="previous_working_as" className="block text-sm font-medium text-gray-700 mb-1">Previous Working As <span className="text-red-500">*</span></label>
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
            </div>
          </div>

          {/* CTC fields */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="ctc_before" className="block text-sm font-medium text-gray-700 mb-1">CTC Before (₹)</label>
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
              <p className="text-xs text-gray-500 mt-1">Digits only. Example: 360000 for ₹3 LPM.</p>
            </div>

            <div>
              <label htmlFor="ctc_expected" className="block text-sm font-medium text-gray-700 mb-1">CTC Expected (₹)</label>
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
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <button
              type="submit"
              className="flex-1 bg-green-600 text-white py-3 rounded-xl hover:bg-green-700 transition shadow"
            >
              Submit Resume
            </button>
            <button
              type="button"
              onClick={resetForm}
              className="px-5 py-3 rounded-xl border border-gray-300 hover:bg-gray-50 transition"
            >
              Reset
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
