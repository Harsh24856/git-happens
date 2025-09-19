import { useState, useEffect } from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../src/contexts/AuthContext";
import apiService from "../src/utils/api";

export default function ReferralDashboard() {
  const { user, loading: authLoading } = useAuth();
  const [referrals, setReferrals] = useState([]);
  const [facilities, setFacilities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("my-referrals");
  const [statusFilter, setStatusFilter] = useState("all");

  if (authLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  if (!user) return <Navigate to="/signin" replace />;

  useEffect(() => {
    loadDashboardData();
  }, [user]);

  const loadDashboardData = async () => {
    try {
      setLoading(true);
      
      // Load user's referrals
      const referralsResponse = await apiService.getUserReferrals(user.email);
      if (referralsResponse.success) {
        setReferrals(referralsResponse.data);
      }

      // Load healthcare facilities
      const facilitiesResponse = await apiService.getHealthcareFacilities();
      if (facilitiesResponse.success) {
        setFacilities(facilitiesResponse.data);
      }

    } catch (error) {
      console.error('Error loading dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const updateReferralStatus = async (referralId, newStatus, response = '') => {
    try {
      const updateData = { status: newStatus };
      if (response) {
        updateData.hospital_response = response;
      }

      const result = await apiService.updateReferralStatus(referralId, updateData);
      if (result.success) {
        // Refresh referrals list
        loadDashboardData();
        alert('Referral status updated successfully!');
      }
    } catch (error) {
      console.error('Error updating referral status:', error);
      alert('Failed to update referral status');
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending': return 'yellow';
      case 'acknowledged': return 'blue';
      case 'scheduled': return 'purple';
      case 'completed': return 'green';
      case 'cancelled': return 'red';
      default: return 'gray';
    }
  };

  const getUrgencyColor = (urgency) => {
    switch (urgency) {
      case 'urgent': return 'red';
      case 'priority': return 'orange';
      case 'routine': return 'green';
      default: return 'gray';
    }
  };

  const filteredReferrals = statusFilter === 'all' 
    ? referrals 
    : referrals.filter(r => r.status === statusFilter);

  const tabs = [
    { id: "my-referrals", title: "My Referrals", icon: "📋" },
    { id: "facilities", title: "Healthcare Facilities", icon: "🏥" },
    { id: "analytics", title: "Analytics", icon: "📊" }
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 py-8">
      <div className="max-w-7xl mx-auto p-6">
        <div className="bg-white shadow-xl rounded-2xl overflow-hidden border border-gray-100">
          
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-600 to-purple-700 px-6 py-8">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-white mb-2">
                  Referral Management Dashboard
                </h1>
                <p className="text-blue-100">
                  Track and manage hospital referrals for maternal health cases
                </p>
              </div>
              <div className="text-right">
                <div className="text-white/80 text-sm">Total Referrals</div>
                <div className="text-white font-bold text-2xl">{referrals.length}</div>
              </div>
            </div>
          </div>

          {/* Navigation Tabs */}
          <div className="border-b border-gray-200">
            <nav className="flex space-x-8 px-6">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`py-4 px-2 border-b-2 font-medium text-sm transition-colors duration-200 ${
                    activeTab === tab.id
                      ? 'border-blue-500 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  <span className="mr-2">{tab.icon}</span>
                  {tab.title}
                </button>
              ))}
            </nav>
          </div>

          {/* Tab Content */}
          <div className="p-6">
            
            {/* My Referrals Tab */}
            {activeTab === "my-referrals" && (
              <div className="space-y-6">
                
                {/* Filters */}
                <div className="flex justify-between items-center">
                  <h3 className="text-lg font-semibold text-gray-900">My Referrals</h3>
                  <div className="flex gap-2">
                    <select
                      value={statusFilter}
                      onChange={(e) => setStatusFilter(e.target.value)}
                      className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="all">All Status</option>
                      <option value="pending">Pending</option>
                      <option value="acknowledged">Acknowledged</option>
                      <option value="scheduled">Scheduled</option>
                      <option value="completed">Completed</option>
                      <option value="cancelled">Cancelled</option>
                    </select>
                  </div>
                </div>

                {/* Referrals List */}
                <div className="space-y-4">
                  {filteredReferrals.length === 0 ? (
                    <div className="text-center py-12">
                      <div className="text-6xl mb-4">📋</div>
                      <h3 className="text-xl font-semibold text-gray-700 mb-2">No Referrals Found</h3>
                      <p className="text-gray-500">
                        {statusFilter === 'all' 
                          ? 'You haven\'t made any referrals yet.' 
                          : `No referrals with status "${statusFilter}".`}
                      </p>
                    </div>
                  ) : (
                    filteredReferrals.map((referral) => (
                      <div key={referral.id} className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
                        <div className="flex justify-between items-start mb-4">
                          <div>
                            <h4 className="text-lg font-semibold text-gray-900 mb-1">
                              {referral.patient_name}
                            </h4>
                            <p className="text-sm text-gray-600">
                              Risk Score: <span className="font-medium text-red-600">
                                {referral.risk_score?.toFixed(3) || 'N/A'}
                              </span>
                            </p>
                          </div>
                          <div className="flex gap-2">
                            <span className={`px-3 py-1 text-xs font-medium rounded-full bg-${getStatusColor(referral.status)}-100 text-${getStatusColor(referral.status)}-700`}>
                              {referral.status.toUpperCase()}
                            </span>
                            <span className={`px-3 py-1 text-xs font-medium rounded-full bg-${getUrgencyColor(referral.urgency_level)}-100 text-${getUrgencyColor(referral.urgency_level)}-700`}>
                              {referral.urgency_level.toUpperCase()}
                            </span>
                          </div>
                        </div>

                        <div className="grid md:grid-cols-2 gap-4 mb-4">
                          <div>
                            <p className="text-sm text-gray-600">
                              <strong>Hospital Type:</strong> {referral.hospital_type}
                            </p>
                            <p className="text-sm text-gray-600">
                              <strong>Contact Method:</strong> {referral.contact_preference}
                            </p>
                          </div>
                          <div>
                            <p className="text-sm text-gray-600">
                              <strong>Created:</strong> {new Date(referral.created_at).toLocaleDateString()}
                            </p>
                            {referral.scheduled_date && (
                              <p className="text-sm text-gray-600">
                                <strong>Scheduled:</strong> {new Date(referral.scheduled_date).toLocaleDateString()}
                              </p>
                            )}
                          </div>
                        </div>

                        {referral.notes && (
                          <div className="mb-4 p-3 bg-gray-50 rounded-lg">
                            <p className="text-sm text-gray-700">
                              <strong>Notes:</strong> {referral.notes}
                            </p>
                          </div>
                        )}

                        {referral.hospital_response && (
                          <div className="mb-4 p-3 bg-blue-50 rounded-lg border border-blue-200">
                            <p className="text-sm text-blue-800">
                              <strong>Hospital Response:</strong> {referral.hospital_response}
                            </p>
                          </div>
                        )}

                        {/* Action Buttons */}
                        <div className="flex gap-2">
                          {referral.status === 'pending' && (
                            <>
                              <button
                                onClick={() => updateReferralStatus(referral.id, 'acknowledged')}
                                className="px-4 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700"
                              >
                                Mark Acknowledged
                              </button>
                              <button
                                onClick={() => {
                                  const response = prompt('Enter hospital response:');
                                  if (response) {
                                    updateReferralStatus(referral.id, 'scheduled', response);
                                  }
                                }}
                                className="px-4 py-2 bg-purple-600 text-white text-sm rounded-lg hover:bg-purple-700"
                              >
                                Schedule Appointment
                              </button>
                            </>
                          )}
                          {referral.status === 'scheduled' && (
                            <button
                              onClick={() => updateReferralStatus(referral.id, 'completed')}
                              className="px-4 py-2 bg-green-600 text-white text-sm rounded-lg hover:bg-green-700"
                            >
                              Mark Completed
                            </button>
                          )}
                          <button
                            onClick={() => updateReferralStatus(referral.id, 'cancelled')}
                            className="px-4 py-2 bg-red-600 text-white text-sm rounded-lg hover:bg-red-700"
                          >
                            Cancel
                          </button>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}

            {/* Healthcare Facilities Tab */}
            {activeTab === "facilities" && (
              <div className="space-y-6">
                <h3 className="text-lg font-semibold text-gray-900">Healthcare Facilities Directory</h3>
                
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {facilities.map((facility) => (
                    <div key={facility.id} className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <h4 className="text-lg font-semibold text-gray-900 mb-1">
                            {facility.name}
                          </h4>
                          <span className={`px-2 py-1 text-xs font-medium rounded-full bg-${facility.type === 'government' ? 'blue' : facility.type === 'private' ? 'purple' : 'green'}-100 text-${facility.type === 'government' ? 'blue' : facility.type === 'private' ? 'purple' : 'green'}-700`}>
                            {facility.type.toUpperCase()}
                          </span>
                        </div>
                        <div className="text-right">
                          <div className="text-sm text-gray-600">Beds Available</div>
                          <div className="text-lg font-bold text-green-600">{facility.beds_available}</div>
                        </div>
                      </div>

                      <div className="space-y-2 mb-4">
                        <p className="text-sm text-gray-600">
                          <strong>Address:</strong> {facility.address}
                        </p>
                        <p className="text-sm text-gray-600">
                          <strong>Phone:</strong> {facility.phone}
                        </p>
                        <p className="text-sm text-gray-600">
                          <strong>Hours:</strong> {facility.availability}
                        </p>
                      </div>

                      {facility.specialties && facility.specialties.length > 0 && (
                        <div className="mb-4">
                          <p className="text-sm font-medium text-gray-700 mb-2">Specialties:</p>
                          <div className="flex flex-wrap gap-1">
                            {facility.specialties.map((specialty, index) => (
                              <span key={index} className="px-2 py-1 text-xs bg-gray-100 text-gray-700 rounded-full">
                                {specialty}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}

                      <button className="w-full px-4 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700">
                        Contact Facility
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Analytics Tab */}
            {activeTab === "analytics" && (
              <div className="space-y-6">
                <h3 className="text-lg font-semibold text-gray-900">Referral Analytics</h3>
                
                <div className="grid md:grid-cols-4 gap-6">
                  <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
                    <div className="text-2xl font-bold text-blue-700">
                      {referrals.length}
                    </div>
                    <div className="text-sm text-blue-600">Total Referrals</div>
                  </div>
                  
                  <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-6">
                    <div className="text-2xl font-bold text-yellow-700">
                      {referrals.filter(r => r.status === 'pending').length}
                    </div>
                    <div className="text-sm text-yellow-600">Pending</div>
                  </div>
                  
                  <div className="bg-green-50 border border-green-200 rounded-xl p-6">
                    <div className="text-2xl font-bold text-green-700">
                      {referrals.filter(r => r.status === 'completed').length}
                    </div>
                    <div className="text-sm text-green-600">Completed</div>
                  </div>
                  
                  <div className="bg-red-50 border border-red-200 rounded-xl p-6">
                    <div className="text-2xl font-bold text-red-700">
                      {referrals.filter(r => r.urgency_level === 'urgent').length}
                    </div>
                    <div className="text-sm text-red-600">Urgent Cases</div>
                  </div>
                </div>

                <div className="bg-white border border-gray-200 rounded-xl p-6">
                  <h4 className="text-lg font-semibold text-gray-900 mb-4">Referral Success Rate</h4>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Completion Rate</span>
                      <span className="font-medium">
                        {referrals.length > 0 
                          ? Math.round((referrals.filter(r => r.status === 'completed').length / referrals.length) * 100)
                          : 0}%
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Average Response Time</span>
                      <span className="font-medium">2.3 hours</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Most Used Hospital Type</span>
                      <span className="font-medium">Government</span>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}