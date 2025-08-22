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
import Hire from "./Components/Hire";
import Dashboard from "./Components/Dashboard";



export default function App() {
  const [user, setUser] = useState(null); // track signed-in user
  const [applyFor, setApplyFor] = useState(null);// ask wether to apply for doc or technical staff

  return (
    <Router>
      {/* Pass user + setUser to Navbar */}
      <Navbar user={user} setUser={setUser} />

      <Routes>
        {/* Home Page (default route) */}
        <Route 
          path="/" 
          element={
            <>
              <Content />
              <Role />
            </>
          } 
        />

        {/* Sign In Page */}
        <Route path="/signin" element={<SignIn setUser={setUser} />} />
        <Route path="/signup" element={<SignUp setUser={setUser} />} />
        <Route path="/chooseRole" element={<AskRole setApplyFor = {setApplyFor} />}/>
        <Route path="/apply-doctor" element={<DocResume /> }/>
        <Route path="/apply-staff" element={<StaffResume /> }/>
        <Route path="/hire" element={<Hire />}/>
        <Route path="/dashboard" element={<Dashboard />}/>
      </Routes>
    </Router>
  );
}