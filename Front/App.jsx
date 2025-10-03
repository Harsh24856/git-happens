import { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Navbar from "./Components/Navbar";
import Content from "./Components/Content";
import Role from "./Components/Role";
import SignIn from "./Components/SignIn";
import SignUp from "./Components/SignUp";
import PrePeg from "./Components/PrePeg";
import Feed from "./Components/Feed";
import UserDashboard from "./Components/UserDashboard";
import PrePegOp from "./Components/PrePegOp";
import PostDel from "./Components/PostDel";
import GeminiSummary from "./Components/GeminiSummary";
import ProtectedRoute from "./Components/ProtectedRoute";
import FieldGuide from "./Components/Fieldguide";
import SupervisorDashboard from "./Components/Supervisor";
import PostDeliveryResult from "./Components/Res";


export default function App() {
  const [user, setUser] = useState(null);

  // Restore session from localStorage
  useEffect(() => {
    const token = localStorage.getItem("token");
    const storedUser = localStorage.getItem("user");
    if (token && storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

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

        {/* Pre-pregnancy (protected) */}
        <Route
          path="/pre-peg"
          element={
            <ProtectedRoute user={user}>
              <PrePeg user={user} />
            </ProtectedRoute>
          }
        />

        {/* Feed (public) */}
        <Route path="/feed" element={<Feed />} />

        {/* User dashboard (protected) */}
        <Route
          path="/user-dashboard"
          element={
            <ProtectedRoute user={user}>
              <UserDashboard user={user} />
            </ProtectedRoute>
          }
        />
<Route path="/post-delivery/result" element={<PostDeliveryResult />} />
        {/* Results pages (public) */}
        <Route path="/pre-peg-op" element={<PrePegOp />} />   
        <Route path="/gemini-summary" element={<GeminiSummary />} />        
        <Route path="/post-del" element={
            <ProtectedRoute user={user}>
              <PostDel user={user} />
            </ProtectedRoute>}
        />
        <Route path="/field-guide" element={<FieldGuide />} />
        <Route path="/supervisor-dashboard" element={
            <ProtectedRoute user={user}>
              <SupervisorDashboard user={user} />
            </ProtectedRoute>}
        />
      </Routes>
    </Router>
  );
}