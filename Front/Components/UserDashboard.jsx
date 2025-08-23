// Components/UserDashboard.jsx
import { Navigate, useNavigate } from "react-router-dom";

export default function UserDashboard({ user, role, resumes }) {
  const navigate = useNavigate();

  // Guards
  if (!user) return <Navigate to="/signin" replace />;
  if (!role) {
    return (
      <div className="max-w-3xl mx-auto p-6">
        <div className="bg-white shadow rounded-2xl border border-gray-200 p-6">
          <h2 className="text-xl font-semibold text-gray-800">Choose a role</h2>
          <p className="text-gray-600 mt-2">
            Tell us whether you’re applying as a Doctor or Technical Staff.
          </p>
          <button
            className="mt-4 px-5 py-2.5 rounded-xl bg-blue-600 text-white hover:bg-blue-700"
            onClick={() => navigate("/chooseRole")}
          >
            Choose Role
          </button>
        </div>
      </div>
    );
  }

  // Pick the resume for the current role
  const resume =
    role === "doctor" ? resumes?.doctor : role === "staff" ? resumes?.staff : null;

  const hasResume = !!(resume && Object.keys(resume).length > 0);

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="bg-white shadow rounded-2xl border border-gray-100 overflow-hidden">
        <div className="px-6 py-5 border-b bg-gray-50">
          <h1 className="text-2xl font-semibold text-gray-800">Your Dashboard</h1>
          <p className="text-gray-600">Role: <span className="font-medium">{role}</span></p>
        </div>

        <div className="p-6 space-y-6">
          {/* Resume Section */}
          <section>
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-lg font-semibold text-gray-800">Resume</h2>

              {hasResume ? (
                <button
                onClick={() =>
               navigate("/edit-resume", { state: { forceEdit: true } })
               }
              className="px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700"
              >
              Edit Resume
            </button>
              ) : (
                <button
                  onClick={() => navigate("/edit-resume")}
                  className="px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700"
                >
                  Create Resume
                </button>
              )}
            </div>

            {hasResume ? (
              <ResumePreview role={role} data={resume} />
            ) : (
              <div className="rounded-xl border border-dashed border-gray-300 p-6 text-gray-600">
                You haven’t created a resume yet. Click{" "}
                <span className="font-medium">Create Resume</span> to get started.
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}

/* ---------- Small preview renderer ---------- */
function ResumePreview({ role, data }) {
  if (role === "doctor") {
    return (
      <dl className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Field label="Full Name" value={data.full_name} />
        <Field label="Age" value={data.age} />
        <Field label="Speciality" value={data.speciality} />
        <Field label="MBBS College" value={data.mbbs_college} />
        <Field label="MD / MS" value={data.md_ms_college} />
        <Field label="Superspecialization" value={data.superspecialization} />
        <Field label="Fellowship" value={data.fellowship} />
        <Field label="Experience (years)" value={data.experience} />
        <Field label="CTC Before (₹)" value={data.ctc_before} />
        <Field label="CTC Expected (₹)" value={data.ctc_expected} />
      </dl>
    );
  }

  // staff
  return (
    <dl className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <Field label="Full Name" value={data.name} />
      <Field label="Age" value={data.age} />
      <Field label="Gender" value={data.gender} />
      <Field label="Apply For Role" value={data.apply_for} />
      <Field label="Graduation College" value={data.graduation_college} />
      <Field label="Year of Graduation" value={data.year_of_graduation} />
      <Field label="Work Experience (years)" value={data.work_experience} />
      <Field label="Previous Working In" value={data.previous_working_in} />
      <Field label="Previous Working As" value={data.previous_working_as} />
      <Field label="CTC Before (₹)" value={data.ctc_before} />
      <Field label="CTC Expected (₹)" value={data.ctc_expected} />
    </dl>
  );
}

function Field({ label, value }) {
  return (
    <div>
      <dt className="text-gray-500 text-sm">{label}</dt>
      <dd className="font-medium">{value || "-"}</dd>
    </div>
  );
}
