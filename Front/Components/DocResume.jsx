// Components/DocResume.jsx
import { useEffect, useState } from "react";

const EMPTY_DOC = {
  full_name: "",
  age: "",
  gender: "",
  speciality: "",
  mbbs_college: "",
  md_ms_college: "",
  superspecialization: "",
  fellowship: "",
  experience: "",
  ctc_before: "",
  ctc_expected: "",
  notes: "",
};

export default function DocResume({ initialData, onSave, asEditor = false, forceEdit }) {
  const [mode, setMode] = useState("edit");
  const [formData, setFormData] = useState(EMPTY_DOC);

  // If used as editor, show view when data exists; otherwise start in edit with empty form
  useEffect(() => {
    if (!asEditor) return;
      if (forceEdit) {
    setMode("edit");   // 👈 directly open in edit mode
    setFormData(initialData || { ...EMPTY_DOC });
    return;
  }
    if (initialData && Object.keys(initialData).length) {
      setMode("view");
    } else {
      setFormData({ ...EMPTY_DOC });
      setMode("edit");
    }
  }, [asEditor, initialData, forceEdit]);

  // --- Specialities (full list) ---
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
    setFormData((p) => ({ ...p, [name]: value }));
  };
  const handleDigitsOnly = (e) => {
    const { name, value } = e.target;
    setFormData((p) => ({ ...p, [name]: value.replace(/\D/g, "") }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const required = ["full_name", "age", "gender", "speciality", "md_ms_college"];
    const missing = required.filter((k) => !String(formData[k] || "").trim());
    const ageNum = Number(formData.age);

    if (missing.length) return alert(`Please complete: ${missing.join(", ")}`);
    if (ageNum < 18 || ageNum > 80) return alert("Please enter a valid age between 18 and 80.");

    const payload = {
      ...formData,
      age: ageNum,
      experience: formData.experience ? Number(formData.experience) : null,
      ctc_before: formData.ctc_before ? Number(formData.ctc_before) : null,
      ctc_expected: formData.ctc_expected ? Number(formData.ctc_expected) : null,
    };

    if (asEditor && onSave) {
      onSave(payload);         // updates parent (resumes.doctor)
      setMode("view");
    } else {
      // standalone apply-doctor flow
      console.log("Submitted Data (doctor):", payload);
      alert("Doctor resume submitted.");
    }
  };

  const startEdit = () => {
    setFormData(
      initialData && Object.keys(initialData).length ? { ...initialData } : { ...EMPTY_DOC }
    );
    setMode("edit");
  };

  const resetForm = () => setFormData({ ...EMPTY_DOC });

  // ---------- VIEW MODE (only when used as editor) ----------
  if (asEditor && mode === "view") {
    const r = initialData || {};
    return (
      <div className="min-h-screen bg-gray-50 flex justify-center items-start py-12 px-4">
        <div className="w-full max-w-3xl bg-white rounded-2xl shadow-lg border border-blue-100 overflow-hidden">
          <div className="bg-blue-50 px-6 py-5 border-b border-blue-100">
            <h2 className="text-2xl font-semibold text-blue-700 text-center">Doctor Resume</h2>
          </div>

          <div className="p-6 space-y-6">
            <dl className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Field label="Full Name" value={r.full_name} />
              <Field label="Age" value={r.age} />
              <Field label="Speciality" value={r.speciality} />
              <Field label="MBBS College" value={r.mbbs_college} />
              <Field label="MD / MS" value={r.md_ms_college} />
              <Field label="Superspecialization" value={r.superspecialization} />
              <Field label="Fellowship" value={r.fellowship} />
              <Field label="Experience (years)" value={r.experience} />
              <Field label="CTC Before (₹)" value={r.ctc_before} />
              <Field label="CTC Expected (₹)" value={r.ctc_expected} />
              {/* <Field label="Notes" value={r.notes} /> */}
            </dl>

            <div className="flex justify-end">
              <button
                onClick={startEdit}
                className="px-5 py-2.5 rounded-xl bg-blue-600 text-white hover:bg-blue-700"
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
        className="w-full max-w-3xl bg-white rounded-2xl shadow-lg border border-blue-100 overflow-hidden"
      >
        {/* Header */}
        <div className="bg-blue-50 px-6 py-5 border-b border-blue-100">
          <h2 className="text-2xl font-semibold text-blue-700 text-center">Doctor Resume</h2>
        </div>

        <div className="p-6 space-y-6">
          {/* Name and Age */}
         <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
  <Labeled id="full_name" label="Full Name" required>
    <input
      id="full_name"
      name="full_name"
      value={formData.full_name}
      onChange={handleChange}
      className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
      required
    />
  </Labeled>

  <Labeled id="age" label="Age" required note="Digits only (18–80).">
    <input
      id="age"
      name="age"
      value={formData.age}
      onChange={handleDigitsOnly}
      inputMode="numeric"
      className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
      required
    />
  </Labeled>

  <Labeled id="gender" label="Gender" required>
    <select
      id="gender"
      name="gender"
      value={formData.gender}
      onChange={handleChange}
      className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
      required
    >
      <option value="">Select Gender</option>
      <option value="Male">Male</option>
      <option value="Female">Female</option>
      <option value="Other">Other</option>
    </select>
  </Labeled>
</div>

          {/* Speciality with datalist */}
          <div>
            <Label htmlFor="speciality" required>Speciality</Label>
            <input
              id="speciality"
              list="specialities"
              name="speciality"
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
            <Labeled id="mbbs_college" label="MBBS College">
              <input
                id="mbbs_college"
                name="mbbs_college"
                value={formData.mbbs_college}
                onChange={handleChange}
                className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </Labeled>

            <div>
              <Label htmlFor="md_ms_college" required>MD / MS</Label>
              <select
                id="md_ms_college"
                name="md_ms_college"
                value={formData.md_ms_college}
                onChange={handleChange}
                className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              >
                <option value="" disabled>Select MD or MS</option>
                <option value="MD">MD</option>
                <option value="MS">MS</option>
              </select>
            </div>
          </div>

          {/* Superspecialization & Fellowship */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Labeled id="superspecialization" label="Superspecialization">
              <input
                id="superspecialization"
                name="superspecialization"
                value={formData.superspecialization}
                onChange={handleChange}
                className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="e.g. DM Cardiology / MCh Neurosurgery"
              />
            </Labeled>
            <Labeled id="fellowship" label="Fellowship">
              <input
                id="fellowship"
                name="fellowship"
                value={formData.fellowship}
                onChange={handleChange}
                className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </Labeled>
          </div>

          {/* Experience and CTC */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Labeled id="experience" label="Experience (years)">
              <input
                id="experience"
                name="experience"
                value={formData.experience}
                onChange={handleDigitsOnly}
                inputMode="numeric"
                className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </Labeled>
            <Labeled id="ctc_before" label="CTC Before (₹)">
              <input
                id="ctc_before"
                name="ctc_before"
                value={formData.ctc_before}
                onChange={handleDigitsOnly}
                inputMode="numeric"
                className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </Labeled>
          </div>

          <Labeled id="ctc_expected" label="CTC Expected (₹)">
            <input
              id="ctc_expected"
              name="ctc_expected"
              value={formData.ctc_expected}
              onChange={handleDigitsOnly}
              inputMode="numeric"
              className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </Labeled>

          {/* Notes (optional) */}
          {/* <Labeled id="notes" label="Additional Notes">
            <textarea
              id="notes"
              name="notes"
              rows={3}
              value={formData.notes}
              onChange={handleChange}
              className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Key highlights, publications, notice period, etc."
            />
          </Labeled> */}

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <button
              type="submit"
              className="flex-1 bg-blue-600 text-white py-3 rounded-xl hover:bg-blue-700 transition shadow"
            >
              {asEditor ? "Save Resume" : "Submit Resume"}
            </button>
            <button
              type="button"
              onClick={resetForm}
              className="px-5 py-3 rounded-xl border border-gray-300 hover:bg-gray-50 transition"
            >
              Reset
            </button>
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
    <label htmlFor={htmlFor} className="block text-sm font-medium text-gray-700 mb-1">
      {children} {required && <span className="text-red-500">*</span>}
    </label>
  );
}
function Labeled({ id, label, required, note, children }) {
  return (
    <div>
      <Label htmlFor={id} required={required}>{label}</Label>
      {children}
      {note && <p className="text-xs text-gray-500 mt-1">{note}</p>}
    </div>
  );
}
