import { useState } from "react";
import Navbar from "./Components/Navbar";
import Content from "./Components/Content";
import Role from "./Components/Role";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import SignIn from "./Components/SignIn";
import SignUp from "./Components/SignUp";
import AskRole from "./Components/AskRole";
import DocResume from "./Components/DocResume";
import StaffResume from "./Components/StaffResume";
import PrePeg from "./Components/PrePeg";
import EditResume from "./Components/EditResume";
import Feed from "./Components/Feed";
import Apply from "./Components/Apply";
import UserDashboard from "./Components/UserDashboard";
import HospitalDashboard from "./Components/HospitalDashboard";
import PrePegOp from "./Components/PrePegOp";


export default function App() {
  const [user, setUser] = useState(null);            // track signed-in user
  const [role, setRole] = useState(null);            // "doctor" | "staff"
  const [resumes, setResumes] = useState({
    doctor: null,
    staff: null,
  }); // store both variants separately

  return (
    <Router>
      <Navbar user={user} setUser={setUser} />

      <Routes>
        {/* Home */}
        <Route
          path="/"
          element={
            <>
              <Content />
              <Role />
            </>
          }
        />

        {/* Auth */}
        <Route path="/signin" element={<SignIn setUser={setUser} />} />
        <Route path="/signup" element={<SignUp setUser={setUser} />} />

        {/* Pick role (this component should call setRole("doctor" | "staff") */}
        <Route
          path="/chooseRole"
          element={<AskRole role={role} setRole={setRole} />}
        />

        {/* Standalone apply pages (no editor behavior) */}
        <Route path="/apply-doctor" element={<DocResume />} />
        <Route path="/apply-staff" element={<StaffResume />} />

        {/* Other pages */}
        <Route path="/pre-peg" element={<PrePeg user = {user} />} />

        {/* Edit Resume (wrapper chooses Doc/Staff based on role) */}
        <Route
          path="/edit-resume"
          element={
            <EditResume
              user={user}
              role={role}
              resumes={resumes}
              setResumes={setResumes}
            />
          }
        />
        <Route
          path="/feed"
          element = {
            <Feed />
          }
        />  
        <Route
          path="/apply"
          element = {
            <Apply />
          }
        />  
      <Route
          path="/user-dashboard"
          element = {
            <UserDashboard user = {user} role = {role} resumes = {resumes} />
          }
        />
      <Route
          path="/hosp-dashboard"
          element = {
            <HospitalDashboard />
          }  
      />
      <Route
          path="/pre-peg-op"
          element = {
            <PrePegOp />
          }
      />        
      </Routes>  
    </Router>
  );
}
