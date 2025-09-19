import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./src/contexts/AuthContext";

import Navbar from "./Components/Navbar";
import Footer from "./Components/Footer";
import FloatingVoiceChat from "./src/components/FloatingVoiceChat";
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

// Core application components
import PregnancyTracker from "./Components/PregnancyTracker";
import HealthLibrary from "./Components/HealthLibrary";
import CommunityHub from "./Components/CommunityHub";
import EmergencyResources from "./Components/EmergencyResources";
import HealthAnalytics from "./Components/HealthAnalytics";

// New core workflow components
import FieldGuide from "./Components/FieldGuide";
import SupervisorDashboard from "./Components/SupervisorDashboard";

export default function App() {

  return (
    <AuthProvider>
      <Router>
        <Navbar />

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
          <Route path="/signin" element={<SignIn />} />
          <Route path="/signup" element={<SignUp />} />

          {/* Pre-pregnancy (protected) */}
          <Route
            path="/pre-peg"
            element={
              <ProtectedRoute>
                <PrePeg />
              </ProtectedRoute>
            }
          />

          {/* Feed (public) */}
          <Route path="/feed" element={<Feed />} />

          {/* User dashboard (protected) */}
          <Route
            path="/user-dashboard"
            element={
              <ProtectedRoute>
                <UserDashboard />
              </ProtectedRoute>
            }
          />

          {/* Post-delivery advice (protected) */}
          <Route
            path="/post-del"
            element={
              <ProtectedRoute>
                <PostDel />
              </ProtectedRoute>
            }
          />

          {/* New comprehensive pages */}
          <Route
            path="/pregnancy-tracker"
            element={
              <ProtectedRoute>
                <PregnancyTracker />
              </ProtectedRoute>
            }
          />

          <Route path="/health-library" element={<HealthLibrary />} />

          <Route
            path="/community-hub"
            element={
              <ProtectedRoute>
                <CommunityHub />
              </ProtectedRoute>
            }
          />

          <Route
            path="/emergency-resources"
            element={<EmergencyResources />}
          />

          <Route
            path="/health-analytics"
            element={
              <ProtectedRoute>
                <HealthAnalytics />
              </ProtectedRoute>
            }
          />

          {/* Core workflow pages */}
          <Route path="/field-guide" element={<FieldGuide />} />
          <Route
            path="/supervisor-dashboard"
            element={
              <ProtectedRoute>
                <SupervisorDashboard />
              </ProtectedRoute>
            }
          />

          {/* Results pages (public) */}
          <Route path="/pre-peg-op" element={<PrePegOp />} />
          <Route path="/gemini-summary" element={<GeminiSummary />} />
        </Routes>
        
        {/* Global floating voice chat */}
        <FloatingVoiceChat />
        
        <Footer />
      </Router>
    </AuthProvider>
  );
}