// Components/EditResume.jsx
import { Navigate } from "react-router-dom";
import DocResume from "./DocResume";
import StaffResume from "./StaffResume";

export default function EditResume({ user, role, resumes, setResumes }) {
  // --- Guards INSIDE the page (your chosen approach) ---
  if (!user) return <Navigate to="/signin" replace />;
  if (!role) return <Navigate to="/chooseRole" replace />;

  // --- Save handlers write into the correct bucket ---
  const saveDoctor = (data) => {
    setResumes((prev) => ({ ...(prev || {}), doctor: data }));
  };

  const saveStaff = (data) => {
    setResumes((prev) => ({ ...(prev || {}), staff: data }));
  };

  // --- Role-based rendering ---
  if (role === "doctor") {
    return (
      <DocResume
        initialData={resumes?.doctor || null} // prefill if present
        onSave={saveDoctor}                   // bubble saved doc resume up
        asEditor                              // enables view/edit behavior
      />
    );
  }

  if (role === "staff") {
    return (
      <StaffResume
        initialData={resumes?.staff || null}
        onSave={saveStaff}
        asEditor
      />
    );
  }

  // Fallback if role is somehow something else
  return (
    <div className="p-6">
      <p className="text-gray-700">
        Unknown role. Please choose your role again.
      </p>
      <a
        href="/chooseRole"
        className="inline-block mt-3 px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700"
      >
        Choose Role
      </a>
    </div>
  );
}
