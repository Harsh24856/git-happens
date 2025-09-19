import { Routes, Route } from 'react-router-dom';
import { Navigate } from 'react-router-dom';

// Import components
import SignIn from '../Components/SignIn';
import SignUp from '../Components/SignUp';
import Role from '../Components/Role';
import PrePeg from '../Components/PrePeg';
import PrePegOp from '../Components/PrePegOp';
import PostDel from '../Components/PostDel';
import PregnancyTracker from '../Components/PregnancyTracker';
import SupervisorDashboard from '../Components/SupervisorDashboard';
import UserDashboard from '../Components/UserDashboard';
import ReferralDashboard from '../Components/ReferralDashboard';
import HealthLibrary from '../Components/HealthLibrary';
import HealthAnalytics from '../Components/HealthAnalytics';
import EmergencyResources from '../Components/EmergencyResources';
import CommunityHub from '../Components/CommunityHub';
import Feed from '../Components/Feed';
import FieldGuide from '../Components/FieldGuide';
import ProtectedRoute from '../Components/ProtectedRoute';

export default function AppRoutes() {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/signin" element={<SignIn />} />
      <Route path="/signup" element={<SignUp />} />
      
      {/* Protected Routes */}
      <Route path="/" element={
        <ProtectedRoute>
          <Role />
        </ProtectedRoute>
      } />
      
      <Route path="/dashboard" element={
        <ProtectedRoute>
          <UserDashboard />
        </ProtectedRoute>
      } />
      
      {/* Pre-Pregnancy Assessment */}
      <Route path="/pre-peg" element={
        <ProtectedRoute>
          <PrePeg />
        </ProtectedRoute>
      } />
      
      <Route path="/pre-peg-op" element={
        <ProtectedRoute>
          <PrePegOp />
        </ProtectedRoute>
      } />
      
      {/* Post-Delivery Support */}
      <Route path="/post-del" element={
        <ProtectedRoute>
          <PostDel />
        </ProtectedRoute>
      } />
      
      {/* Pregnancy Tracking */}
      <Route path="/pregnancy-tracker" element={
        <ProtectedRoute>
          <PregnancyTracker />
        </ProtectedRoute>
      } />
      
      {/* Dashboards */}
      <Route path="/supervisor-dashboard" element={
        <ProtectedRoute>
          <SupervisorDashboard />
        </ProtectedRoute>
      } />
      
      <Route path="/referral-dashboard" element={
        <ProtectedRoute>
          <ReferralDashboard />
        </ProtectedRoute>
      } />
      
      {/* Health Resources */}
      <Route path="/health-library" element={
        <ProtectedRoute>
          <HealthLibrary />
        </ProtectedRoute>
      } />
      
      <Route path="/health-analytics" element={
        <ProtectedRoute>
          <HealthAnalytics />
        </ProtectedRoute>
      } />
      
      <Route path="/emergency-resources" element={
        <ProtectedRoute>
          <EmergencyResources />
        </ProtectedRoute>
      } />
      
      {/* Community Features */}
      <Route path="/community-hub" element={
        <ProtectedRoute>
          <CommunityHub />
        </ProtectedRoute>
      } />
      
      <Route path="/feed" element={
        <ProtectedRoute>
          <Feed />
        </ProtectedRoute>
      } />
      
      {/* Field Worker Tools */}
      <Route path="/field-guide" element={
        <ProtectedRoute>
          <FieldGuide />
        </ProtectedRoute>
      } />
      
      <Route path="/field-dashboard" element={
        <ProtectedRoute>
          <SupervisorDashboard />
        </ProtectedRoute>
      } />
      
      {/* Catch-all redirect */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}