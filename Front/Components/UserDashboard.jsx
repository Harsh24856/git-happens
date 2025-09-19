import { useAuth } from "../src/contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { supabase } from "../src/lib/supabase";

export default function UserDashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchData() {
      try {
        console.log('Fetching user dashboard data...');
        let allRecords = [];
        
        // Try to get pre-pregnancy records directly from Supabase
        try {
          const { data: pregnancyData, error: pregnancyError } = await supabase
            .from('pre_pregnancy_records')
            .select('*')
            .order('created_at', { ascending: false })
            .limit(20);
            
          if (pregnancyError) {
            console.log('Pre-pregnancy table might not exist yet:', pregnancyError.message);
          } else if (pregnancyData) {
            console.log('Found pre-pregnancy records:', pregnancyData.length);
            allRecords = [...allRecords, ...pregnancyData];
          }
        } catch (pregnancyErr) {
          console.log('Pre-pregnancy records not available:', pregnancyErr.message);
        }
        
        // Try to get maternal health records
        try {
          const { data: healthData, error: healthError } = await supabase
            .from('maternal_health_records')
            .select('*')
            .order('created_at', { ascending: false })
            .limit(20);
            
          if (healthError) {
            console.log('Maternal health table might not exist yet:', healthError.message);
          } else if (healthData) {
            console.log('Found maternal health records:', healthData.length);
            allRecords = [...allRecords, ...healthData];
          }
        } catch (healthErr) {
          console.log('Maternal health records not available:', healthErr.message);
        }
        
        // Sort all records by created_at and take the most recent 10
        allRecords.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
        const recentRecords = allRecords.slice(0, 10);
        
        // Check survey status for these records
        try {
          const recordIds = recentRecords.map(r => r.id);
          const { data: surveyData, error: surveyError } = await supabase
            .from('record_surveys')
            .select('record_id')
            .in('record_id', recordIds);
            
          if (!surveyError && surveyData) {
            const surveyedIds = new Set(surveyData.map(s => s.record_id));
            recentRecords.forEach(record => {
              record.surveyed = surveyedIds.has(record.id);
            });
          }
        } catch (surveyErr) {
          console.log('Survey status check not available:', surveyErr.message);
          // Default all to not surveyed
          recentRecords.forEach(record => {
            record.surveyed = false;
          });
        }
        
        setData(recentRecords);
        console.log('Dashboard loaded with', allRecords.length, 'total records');
        
      } catch (err) {
        console.error('Dashboard fetch error:', err);
        setError(`Unable to load dashboard data: ${err.message}`);
        setData([]);
      } finally {
        setLoading(false);
      }
    }
    
    if (user) {
      fetchData();
    } else {
      setLoading(false);
    }
  }, [user]);

  const markSurveyed = async (id) => {
    try {
      // Update local state immediately for better UX
      setData((prev) =>
        prev.map((row) =>
          row.id === id ? { ...row, surveyed: true } : row
        )
      );
      
      // Try to save to a simple survey tracking (we'll create this table if needed)
      try {
        const { error } = await supabase
          .from('record_surveys')
          .upsert({ 
            record_id: id, 
            user_id: user.id, 
            surveyed_at: new Date().toISOString() 
          });
          
        if (error) {
          console.log('Survey tracking not available yet:', error.message);
        } else {
          console.log(`Successfully marked record ${id} as surveyed`);
        }
      } catch (surveyErr) {
        console.log('Survey tracking table not available:', surveyErr.message);
      }
      
    } catch (err) {
      console.error("Failed to update surveyed:", err);
      // Revert local state if there was an error
      setData((prev) =>
        prev.map((row) =>
          row.id === id ? { ...row, surveyed: false } : row
        )
      );
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
            Welcome back, {user?.email?.split('@')[0] || 'User'}!
            <span className="px-3 py-1 text-sm bg-blue-100 text-blue-700 rounded-full">DEMO MODE</span>
          </h1>
          <p className="text-gray-600 mt-2">Here's what's happening with your maternal health journey</p>
          <div className="mt-3 p-3 bg-blue-50 border border-blue-200 rounded-lg">
            <p className="text-sm text-blue-700">
              🔄 <strong>Demo Mode:</strong> All new features are currently using simulated data for demonstration purposes. 
              Real database integration will be implemented in the next phase.
            </p>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-8">
          {/* Core Journey */}
          <div 
            onClick={() => navigate("/pre-peg")}
            className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow cursor-pointer"
          >
            <div className="flex items-center">
              <div className="p-2 bg-blue-100 rounded-lg">
                <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <div className="ml-4">
                <h3 className="text-lg font-semibold text-gray-900">Pre-Pregnancy Care</h3>
                <p className="text-gray-600">Plan your pregnancy journey</p>
              </div>
            </div>
          </div>

          <div 
            onClick={() => navigate("/pregnancy-tracker")}
            className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow cursor-pointer"
          >
            <div className="flex items-center">
              <div className="p-2 bg-purple-100 rounded-lg">
                <span className="text-2xl">🤰</span>
              </div>
              <div className="ml-4">
                <h3 className="text-lg font-semibold text-gray-900">Pregnancy Tracker</h3>
                <p className="text-gray-600">Track your weekly progress</p>
              </div>
            </div>
          </div>

          <div 
            onClick={() => navigate("/post-del")}
            className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow cursor-pointer"
          >
            <div className="flex items-center">
              <div className="p-2 bg-pink-100 rounded-lg">
                <svg className="w-6 h-6 text-pink-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
              </div>
              <div className="ml-4">
                <h3 className="text-lg font-semibold text-gray-900">Post-Delivery Support</h3>
                <p className="text-gray-600">AI-powered advice and support</p>
              </div>
            </div>
          </div>

          <div 
            onClick={() => navigate("/health-analytics")}
            className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow cursor-pointer"
          >
            <div className="flex items-center">
              <div className="p-2 bg-indigo-100 rounded-lg">
                <span className="text-2xl">📊</span>
              </div>
              <div className="ml-4">
                <h3 className="text-lg font-semibold text-gray-900">Health Analytics</h3>
                <p className="text-gray-600">Insights and trends</p>
              </div>
            </div>
          </div>

          {/* Community & Resources */}
          <div 
            onClick={() => navigate("/community-hub")}
            className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow cursor-pointer"
          >
            <div className="flex items-center">
              <div className="p-2 bg-green-100 rounded-lg">
                <span className="text-2xl">👥</span>
              </div>
              <div className="ml-4">
                <h3 className="text-lg font-semibold text-gray-900">Community Hub</h3>
                <p className="text-gray-600">Connect with other mothers</p>
              </div>
            </div>
          </div>

          <div 
            onClick={() => navigate("/health-library")}
            className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow cursor-pointer"
          >
            <div className="flex items-center">
              <div className="p-2 bg-blue-100 rounded-lg">
                <span className="text-2xl">📚</span>
              </div>
              <div className="ml-4">
                <h3 className="text-lg font-semibold text-gray-900">Health Library</h3>
                <p className="text-gray-600">Educational resources</p>
              </div>
            </div>
          </div>

          <div 
            onClick={() => navigate("/emergency-resources")}
            className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow cursor-pointer"
          >
            <div className="flex items-center">
              <div className="p-2 bg-red-100 rounded-lg">
                <span className="text-2xl">🚨</span>
              </div>
              <div className="ml-4">
                <h3 className="text-lg font-semibold text-gray-900">Emergency Resources</h3>
                <p className="text-gray-600">Critical information & contacts</p>
              </div>
            </div>
          </div>

          <div 
            onClick={() => navigate("/feed")}
            className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow cursor-pointer"
          >
            <div className="flex items-center">
              <div className="p-2 bg-orange-100 rounded-lg">
                <svg className="w-6 h-6 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
                </svg>
              </div>
              <div className="ml-4">
                <h3 className="text-lg font-semibold text-gray-900">Community Feed</h3>
                <p className="text-gray-600">Latest posts and updates</p>
              </div>
            </div>
          </div>
        </div>

        {/* Dashboard Data */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Recent Records</h2>
          
          {loading && <div className="p-6 text-gray-600">⏳ Loading dashboard...</div>}
          
          {error && <div className="p-6 text-red-600">⚠️ Error: {error}</div>}
          
          {!loading && !error && data.length === 0 && (
            <div className="text-center py-12">
              <div className="mb-6">
                <svg className="w-20 h-20 text-gray-300 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Welcome to Maatri Care!</h3>
              <p className="text-gray-600 mb-6 max-w-md mx-auto">
                Start your maternal health journey by creating your first assessment. 
                We'll help you track your health and provide personalized guidance.
              </p>
              <div className="space-y-3">
                <button
                  onClick={() => navigate("/pre-peg")}
                  className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium"
                >
                  📋 Create Pre-Pregnancy Assessment
                </button>
                <div className="text-sm text-gray-500">
                  Or explore the <button 
                    onClick={() => navigate("/feed")} 
                    className="text-blue-600 hover:underline"
                  >
                    community feed
                  </button> to connect with other mothers
                </div>
              </div>
            </div>
          )}

          {!loading && !error && data.length > 0 && (
            <div className="overflow-x-auto">
              <table className="min-w-full text-sm text-left">
                <thead className="bg-gray-100 border-b">
                  <tr>
                    <th className="px-4 py-3">ID</th>
                    <th className="px-4 py-3">Name</th>
                    <th className="px-4 py-3">Age</th>
                    <th className="px-4 py-3">Details</th>
                    <th className="px-4 py-3">Type</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3">Created At</th>
                    <th className="px-4 py-3">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {data.slice(0, 10).map((row) => {
                      const createdAt = new Date(row.created_at);
                      const isPregnancyRecord = row.past_pregnancy_count !== undefined;
                      const isHealthRecord = row.systolic_bp !== undefined;
                      
                      return (
                        <tr
                          key={row.id}
                          className="hover:bg-gray-50 border-b last:border-none"
                        >
                          <td className="px-4 py-3 text-xs text-gray-500">
                            {row.id.substring(0, 8)}...
                          </td>
                          <td className="px-4 py-3">{row.name || 'N/A'}</td>
                          <td className="px-4 py-3">{row.age}</td>
                          <td className="px-4 py-3 text-sm">
                            {isPregnancyRecord && (
                              <span>Pregnancies: {row.past_pregnancy_count}</span>
                            )}
                            {isHealthRecord && (
                              <span>BP: {row.systolic_bp}/{row.diastolic_bp}</span>
                            )}
                          </td>
                          <td className="px-4 py-3">
                            <span className={`px-2 py-1 text-xs rounded-full ${
                              isPregnancyRecord 
                                ? 'bg-blue-100 text-blue-800' 
                                : 'bg-green-100 text-green-800'
                            }`}>
                              {isPregnancyRecord ? 'Pre-Pregnancy' : 'Health Record'}
                            </span>
                          </td>
                          <td className="px-4 py-3">
                            <span className="px-2 py-1 text-xs rounded-full bg-gray-100 text-gray-800">
                              Completed
                            </span>
                          </td>
                          <td className="px-4 py-3 text-gray-500 text-sm">
                            {createdAt.toLocaleDateString()}
                          </td>
                          <td className="px-4 py-3 text-center">
                            <button
                              onClick={() => markSurveyed(row.id)}
                              disabled={row.surveyed}
                              className={`w-7 h-7 rounded-full border flex items-center justify-center transition-colors ${
                                row.surveyed
                                  ? "bg-green-500 border-green-600 cursor-default"
                                  : "bg-white border-gray-400 hover:bg-green-100"
                              }`}
                              title={row.surveyed ? "Already reviewed" : "Mark as reviewed"}
                            >
                              {row.surveyed && (
                                <span className="text-white font-bold">✓</span>
                              )}
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}