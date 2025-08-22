import { useState } from "react";

export default function DocResume() {
  const [formData, setFormData] = useState({
    full_name: "",
    age: "",
    speciality: "",
    mbbs_college: "",
    md_ms_college: "",
    superspecialization: "",
    fellowship: "",
    experience: "",
    ctc_before: "",
    ctc_expected: "",
    notes: "",
  });

  // --- Specialities (kept inline as an array for maintainability) ---
  const specialities = [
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

    // Simple validation
    const required = ["full_name", "age", "speciality", "md_ms_college"]; // per your current required fields
    const missing = required.filter((k) => !String(formData[k] || "").trim());
    const ageNum = Number(formData.age);

    if (missing.length) {
      alert(`Please complete: ${missing.join(", ")}`);
      return;
    }

    if (ageNum < 18 || ageNum > 80) {
      alert("Please enter a valid age between 18 and 80.");
      return;
    }

    const payload = {
      ...formData,
      age: ageNum,
      experience: formData.experience ? Number(formData.experience) : null,
      ctc_before: formData.ctc_before ? Number(formData.ctc_before) : null,
      ctc_expected: formData.ctc_expected ? Number(formData.ctc_expected) : null,
    };

    console.log("Submitted Data:", payload);

    // Example: hook up to your API
    // try {
    //   const res = await fetch("/api/resume/doctor", {
    //     method: "POST",
    //     headers: { "Content-Type": "application/json" },
    //     body: JSON.stringify(payload),
    //   });
    //   if (!res.ok) throw new Error("Failed");
    //   alert("Resume submitted successfully.");
    // } catch (err) {
    //   console.error(err);
    //   alert("Something went wrong. Please try again.");
    // }
  };

  const resetForm = () =>
    setFormData({
      full_name: "",
      age: "",
      speciality: "",
      mbbs_college: "",
      md_ms_college: "",
      superspecialization: "",
      fellowship: "",
      experience: "",
      ctc_before: "",
      ctc_expected: "",
      notes: "",
    });

  return (
    <div className="min-h-screen bg-gray-50 flex justify-center items-start py-12 px-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-3xl bg-white rounded-2xl shadow-lg border border-blue-100 overflow-hidden"
      >
        {/* Header */}
        <div className="bg-blue-50 px-6 py-5 border-b border-blue-100">
          <h2 className="text-2xl font-semibold text-blue-700 text-center">Doctor Resume</h2>
        </div>

        <div className="p-6 space-y-6">
          {/* Name and Age */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="full_name" className="block text-sm font-medium text-gray-700 mb-1">
                Full Name <span className="text-red-500">*</span>
              </label>
              <input
                id="full_name"
                type="text"
                name="full_name"
                value={formData.full_name}
                onChange={handleChange}
                className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>

            <div>
              <label htmlFor="age" className="block text-sm font-medium text-gray-700 mb-1">
                Age <span className="text-red-500">*</span>
              </label>
              <input
                id="age"
                type="text"
                inputMode="numeric"
                pattern="[0-9]*"
                name="age"
                value={formData.age}
                onChange={handleDigitsOnly}
                className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
              <p className="text-xs text-gray-500 mt-1">Digits only (18–80).</p>
            </div>
          </div>

          {/* Speciality with datalist */}
          <div>
            <label htmlFor="speciality" className="block text-sm font-medium text-gray-700 mb-1">
              Speciality <span className="text-red-500">*</span>
            </label>
            <input
              id="speciality"
              list="specialities"
              name="speciality"
              placeholder="Select or type Speciality"
              value={formData.speciality}
              onChange={handleChange}
              className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
            <datalist id="specialities">
              {specialities.map((s, i) => (
                <option key={i} value={s} />
              ))}
            </datalist>
          </div>

          {/* Education */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="mbbs_college" className="block text-sm font-medium text-gray-700 mb-1">
                MBBS College
              </label>
              <input
                id="mbbs_college"
                type="text"
                name="mbbs_college"
                value={formData.mbbs_college}
                onChange={handleChange}
                className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label htmlFor="md_ms_college" className="block text-sm font-medium text-gray-700 mb-1">
                MD / MS <span className="text-red-500">*</span>
              </label>
              <select
                id="md_ms_college"
                name="md_ms_college"
                value={formData.md_ms_college}
                onChange={handleChange}
                className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              >
                <option value="" disabled>
                  Select MD or MS
                </option>
                <option value="MD">MD</option>
                <option value="MS">MS</option>
              </select>
            </div>
          </div>

          {/* Superspecialization & Fellowship */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="superspecialization" className="block text-sm font-medium text-gray-700 mb-1">
                Superspecialization
              </label>
              <input
                id="superspecialization"
                type="text"
                name="superspecialization"
                placeholder="e.g. DM Cardiology / MCh Neurosurgery"
                value={formData.superspecialization}
                onChange={handleChange}
                className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label htmlFor="fellowship" className="block text-sm font-medium text-gray-700 mb-1">
                Fellowship
              </label>
              <input
                id="fellowship"
                type="text"
                name="fellowship"
                value={formData.fellowship}
                onChange={handleChange}
                className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          {/* Experience and CTC */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="experience" className="block text-sm font-medium text-gray-700 mb-1">
                Experience (years)
              </label>
              <input
                id="experience"
                type="text"
                inputMode="numeric"
                pattern="[0-9]*"
                name="experience"
                value={formData.experience}
                onChange={handleDigitsOnly}
                className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label htmlFor="ctc_before" className="block text-sm font-medium text-gray-700 mb-1">
                CTC Before (₹)
              </label>
              <input
                id="ctc_before"
                type="text"
                inputMode="numeric"
                pattern="[0-9]*"
                name="ctc_before"
                value={formData.ctc_before}
                onChange={handleDigitsOnly}
                className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <p className="text-xs text-gray-500 mt-1"></p>
            </div>
          </div>

          <div>
            <label htmlFor="ctc_expected" className="block text-sm font-medium text-gray-700 mb-1">
              CTC Expected (₹)
            </label>
            <input
              id="ctc_expected"
              type="text"
              inputMode="numeric"
              pattern="[0-9]*"
              name="ctc_expected"
              value={formData.ctc_expected}
              onChange={handleDigitsOnly}
              className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Notes */}
          {/* <div>
            <label htmlFor="notes" className="block text-sm font-medium text-gray-700 mb-1">
              Additional Notes
            </label>
            <textarea
              id="notes"
              name="notes"
              rows={3}
              placeholder="Key highlights, publications, notice period, etc."
              value={formData.notes}
              onChange={handleChange}
              className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div> */}

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <button
              type="submit"
              className="flex-1 bg-blue-600 text-white py-3 rounded-xl hover:bg-blue-700 transition shadow"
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
