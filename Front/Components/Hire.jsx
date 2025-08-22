import { useMemo, useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";

export default function Hire({user}) {

  const navigate = useNavigate();

  if (!user) return <Navigate to="/signin" replace />
  const [formData, setFormData] = useState({
    hospital_name: "",
    role_type: "",
    speciality: "",
    experience_required: "",
    employment_type: "",
    offered_ctc: "",
    vacancies: "",
    urgency: "",
    location: "",
    working_hours: "",
    notes: "",
  });

  // --- Options ---
  const doctorSpecialities = [
    // Specialists
    "Family Medicine Specialist / Family Physician",
    "Epidemiologist",
    "Anaesthetist Or General Anaesthetist",
    "Aviation Medicine Specialist",
    "Aviation Medicine/Aerospace Medicine Specialist",
    "Biochemistry Specialist",
    "Biophysics Specialist",
    "Blood Bank / Blood Transfusion / Transfusion Medicine Specialist",
    "Critical Care Specialist",
    "Anaesthesia And Critical Care Specialist",
    "Community Health Administration Specialist",
    "Community Medicine Specialist / Social & Preventive Medicine Specialist",
    "Dermatologist / Skin Specialist",
    "Emergency Medicine Specialist / Emergency Physician",
    "Forensic Medicine/Forensic Medicine & Toxicology Specialist",
    "General Physician / Internal Medicine Specialist",
    "Geriatric Medicine Specialist / Geriatric Physician",
    "Health Administration Specialist",
    "Hospital Administration Specialist",
    "Immuno Haematology & Blood Transfusion Specialist",
    "Lab Medicine Specialist",
    "Marine Medicine Specialist",
    "Maternity & Child Health Specialist",
    "Medical Toxicologist",
    "Microbiologist",
    "Nuclear Medicine Specialist",
    "Obstetrician & Gynaecologist / Gynaecologist",
    "Ophthalmologist / Eye Specialist",
    "Paediatrician",
    "Palliative Medicine Specialist / Palliative Physician",
    "Pathologist",
    "Pathologist & Microbiologist",
    "Pharmacologist",
    "Physical Medicine & Rehabilitation Specialist",
    "Physiologist",
    "Psychiatrist",
    "Pulmonary Medicine Specialist / Respiratory Medicine Specialist / Pulmonologist",
    "R & D Specialist / Research & Development Specialist",
    "Radiologist",
    "Sports Medicine Specialist / Sports Physician",
    "TB & Chest Specialist",
    "Thoracic Medicine Specialist",
    "Transfusion Medicine Specialist",
    "Trauma And Critical Care Medicine Specialist",
    "Tropical Medicine Specialist",
    "Anatomist",
    "ENT Surgeon / Ear, Nose and Throat Surgeon",
    "General Surgeon / General and Laparoscopic Surgeon",
    "Neurosurgeon",
    "Orthopaedician / Orthopaedician and Joint Replacement Surgeon",
    "Trauma Surgeon",
    // Superspecialists
    "Cardiac Anaesthetist",
    "Neuro Anaesthetist",
    "Intensivist",
    "Organ Transplant Anaesthetist",
    "Paediatric & Neonatal Anaesthetist",
    "Medical Genetics Specialist",
    "Clinical Haematologist",
    "Head & Neck Surgeon",
    "Nephrologist",
    "Medical Oncologist / Oncologist",
    "Endocrinologist",
    "Cardiologist",
    "Pulmonary Medicine Specialist",
    "Neurologist",
    "Medical Gastroenterologist / Gastroenterologist",
    "Hepatologist",
    "Clinical Immunology & Rheumatologist",
    "Infectious Disease Specialist",
    "Plastic & Reconstructive Surgeon",
    "Surgical Gastroenterologist / G.I. Surgeon",
    "Hepato-Pancreato Biliary Surgeon",
    "Urologist / Genito-urinary surgeon",
    "Vascular Surgeon",
    "Cardio Vascular And Thoracic Surgeon / Ctvs Surgeon",
    "Thoracic Surgeon",
    "Paediatric Cardiothoracic Vascular Surgeon / Paediatric Ctvs Surgeon",
    "Paediatric Surgeon",
    "Surgical Oncologist / Oncosurgeon",
    "Endocrine Surgeon",
    "Hand Surgeon",
    "Virologist",
    "Paediatric Orthopaedician",
    "Gynaecological Oncologist / Gynaecological Oncosurgeon",
    "Reproductive Surgeon",
    "Paediatric Cardiologist",
    "Paediatric Gastroenterologist",
    "Paediatric Hepatologist",
    "Paediatric Neurologist",
    "Paediatric Nephrologist",
    "Paediatric Oncologist",
    "Neonatologist",
    "Paediatric Critical Care Specialist",
    "Joint Replacement Surgeon",
    "Oncopathologist",
    "Geriatric Mental Health Specialist",
    "Child And Adolescent Psychiatrist",
    "Clinical Pharmacologist",
    "Interventional Radiologist",
    "Neuroradiologist",
    // Dental Surgeons
    "General Dentist / Dental Surgeon / Dentist",
    "Pediatric Dentist",
    "Orthodontist",
    "Periodontist",
    "Endodontist",
    "Oral Pathologist",
    "Oral Surgeon",
    "Prosthodontist",
  ];

  // Added: you referenced staffRoles but it wasn't defined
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

  const urgencyOptions = ["High", "Medium", "Low"];

  const dynamicOptions = useMemo(() => {
    if (formData.role_type === "Doctor") return doctorSpecialities;
    if (formData.role_type === "Medical Staff") return staffRoles;
    return [];
  }, [formData.role_type]);

  // --- Handlers ---
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleNumberChange = (e) => {
    const { name, value } = e.target;
    // allow only digits
    const cleaned = value.replace(/\D/g, "");
    setFormData((prev) => ({ ...prev, [name]: cleaned }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Simple client-side validation
    const required = [
      "hospital_name",
      "role_type",
      "speciality",
      "employment_type",
      "location",
    ];
    const missing = required.filter((k) => !formData[k]?.trim());
    if (missing.length) {
      alert(`Please complete: ${missing.join(", ")}`);
      return;
    }

    // Example payload preparation
    const payload = {
      ...formData,
      offered_ctc: formData.offered_ctc ? Number(formData.offered_ctc) : null,
      vacancies: formData.vacancies ? Number(formData.vacancies) : 0,
    };

    console.log("Form submitted:", payload);

    // TODO: Replace with your API endpoint
    // try {
    //   const res = await fetch("/api/hiring/add-doc", {
    //     method: "POST",
    //     headers: { "Content-Type": "application/json" },
    //     body: JSON.stringify(payload),
    //   });
    //   if (!res.ok) throw new Error("Failed to submit");
    //   alert("Job posting submitted successfully.");
    // } catch (err) {
    //   console.error(err);
    //   alert("Something went wrong. Please try again.");
    // }
  };

  const resetForm = () =>
    setFormData({
      hospital_name: "",
      role_type: "",
      speciality: "",
      experience_required: "",
      employment_type: "",
      offered_ctc: "",
      vacancies: "",
      urgency: "",
      location: "",
      working_hours: "",
      notes: "",
    });

  // --- UI ---
  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="bg-white shadow-xl rounded-2xl overflow-hidden border border-blue-100">
        <div className="bg-blue-50 px-6 py-5 border-b border-blue-100">
          <h2 className="text-2xl font-semibold text-blue-700 flex items-center gap-2">
            <span>🏥</span> Hospital Hiring Form
          </h2>
          <p className="text-sm text-blue-700/70 mt-1">
            Fill the details below to post an opening.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="p-6 grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Hospital Name */}
          <div className="md:col-span-2">
            <label htmlFor="hospital_name" className="block text-sm font-medium text-gray-700 mb-1">
              Hospital Name <span className="text-red-500">*</span>
            </label>
            <input
              id="hospital_name"
              type="text"
              name="hospital_name"
              placeholder="e.g., City Care Hospital"
              value={formData.hospital_name}
              onChange={handleChange}
              className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          {/* Role Type */}
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Select Role <span className="text-red-500">*</span>
            </label>
            <div className="grid grid-cols-2 gap-3">
              {[
                { label: "Doctor", value: "Doctor" },
                { label: "Medical Staff", value: "Medical Staff" },
              ].map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setFormData((p) => ({ ...p, role_type: opt.value, speciality: "" }))}
                  className={`p-3 rounded-xl border transition shadow-sm hover:shadow w-full ${
                    formData.role_type === opt.value
                      ? "bg-blue-600 text-white border-blue-600"
                      : "bg-white text-gray-700 border-gray-300"
                  }`}
                  aria-pressed={formData.role_type === opt.value}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Speciality / Staff Role */}
          {formData.role_type && (
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                {formData.role_type === "Doctor" ? "Speciality" : "Staff Role"} <span className="text-red-500">*</span>
              </label>
              <input
                list="dynamicOptions"
                name="speciality"
                placeholder={`Select ${formData.role_type}`}
                value={formData.speciality}
                onChange={handleChange}
                className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
              <datalist id="dynamicOptions">
                {dynamicOptions.map((opt, idx) => (
                  <option key={idx} value={opt} />
                ))}
              </datalist>
            </div>
          )}

          {/* Experience Required */}
          <div>
            <label htmlFor="experience_required" className="block text-sm font-medium text-gray-700 mb-1">
              Experience Required
            </label>
            <input
              id="experience_required"
              type="text"
              name="experience_required"
              placeholder="e.g. 2-5 years"
              value={formData.experience_required}
              onChange={handleChange}
              className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Employment Type */}
          <div>
            <label htmlFor="employment_type" className="block text-sm font-medium text-gray-700 mb-1">
              Employment Type <span className="text-red-500">*</span>
            </label>
            <select
              id="employment_type"
              name="employment_type"
              value={formData.employment_type}
              onChange={handleChange}
              className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            >
              <option value="">Select Employment Type</option>
              <option value="Full-Time">Full-Time</option>
              <option value="Part-Time">Part-Time</option>
              <option value="Contract">Contract</option>
              <option value="Internship">Internship</option>
            </select>
          </div>

          {/* Offered CTC */}
          <div>
            <label htmlFor="offered_ctc" className="block text-sm font-medium text-gray-700 mb-1">
              Offered CTC (₹ per annum)
            </label>
            <input
              id="offered_ctc"
              inputMode="numeric"
              pattern="[0-9]*"
              type="text"
              name="offered_ctc"
              placeholder="e.g. 1200000"
              value={formData.offered_ctc}
              onChange={handleNumberChange}
              className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <p className="text-xs text-gray-500 mt-1">Digits only. Example: 1200000 for ₹12 LPA.</p>
          </div>

          {/* Vacancies */}
          <div>
            <label htmlFor="vacancies" className="block text-sm font-medium text-gray-700 mb-1">
              Number of Vacancies
            </label>
            <input
              id="vacancies"
              inputMode="numeric"
              pattern="[0-9]*"
              type="text"
              name="vacancies"
              placeholder="e.g. 3"
              value={formData.vacancies}
              onChange={handleNumberChange}
              className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Urgency */}
          <div>
            <label htmlFor="urgency" className="block text-sm font-medium text-gray-700 mb-1">
              Urgency
            </label>
            <select
              id="urgency"
              name="urgency"
              value={formData.urgency}
              onChange={handleChange}
              className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Select Urgency</option>
              {urgencyOptions.map((u) => (
                <option key={u} value={u}>
                  {u}
                </option>
              ))}
            </select>
          </div>

          {/* Location */}
          <div>
            <label htmlFor="location" className="block text-sm font-medium text-gray-700 mb-1">
              Job Location <span className="text-red-500">*</span>
            </label>
            <input
              id="location"
              type="text"
              name="location"
              placeholder="e.g. Delhi, India"
              value={formData.location}
              onChange={handleChange}
              className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          {/* Working Hours */}
          <div>
            <label htmlFor="working_hours" className="block text-sm font-medium text-gray-700 mb-1">
              Working Hours
            </label>
            <input
              id="working_hours"
              type="text"
              name="working_hours"
              placeholder="e.g. 9:00 AM – 6:00 PM"
              value={formData.working_hours}
              onChange={handleChange}
              className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Notes */}
          <div className="md:col-span-2">
            <label htmlFor="notes" className="block text-sm font-medium text-gray-700 mb-1">
              Additional Notes
            </label>
            <textarea
              id="notes"
              name="notes"
              rows={3}
              placeholder="Any additional information (joining date window, benefits, etc.)"
              value={formData.notes}
              onChange={handleChange}
              className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Actions */}
          <div className="md:col-span-2 flex flex-col sm:flex-row gap-3 pt-2">
            <button
              type="submit"
              className="flex-1 bg-blue-600 text-white py-3 rounded-xl hover:bg-blue-700 transition shadow"
            >
              Submit Job Posting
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

      {/* Subtle footer */}
      <p className="text-center text-xs text-gray-500 mt-4">
        Tip: Convert this into a modal or stepper later if you expect many entries.
      </p>
    </div>
  );
}
