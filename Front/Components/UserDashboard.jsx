import { useAuth } from "../src/contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

export default function UserDashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchData() {
      try {
        const res = await fetch("http://localhost:3000/dashboard/last20");
        if (!res.ok) {
          throw new Error(`HTTP error ${res.status}`);
        }
        const json = await res.json();
        setData(json.data || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  const markSurveyed = async (id) => {
    try {
      const res = await fetch(`http://localhost:3000/dashboard/survey/${id}`, {
        method: "PATCH",
      });
      if (res.ok) {
        // update state so UI reflects surveyed immediately
        setData((prev) =>
          prev.map((row) =>
            row.id === id ? { ...row, surveyed: true } : row
          )
        );
      }
    } catch (err) {
      console.error("Failed to update surveyed:", err);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            Welcome back, {user?.email?.split('@')[0] || 'User'}!
          </h1>
          <p className="text-gray-600 mt-2">Here's what's happening with your maternal health journey</p>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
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
                <p className="text-gray-600">Connect with other mothers</p>
              </div>
            </div>
          </div>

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

          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow cursor-pointer">
            <div className="flex items-center">
              <div className="p-2 bg-green-100 rounded-lg">
                <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
              </div>
              <div className="ml-4">
                <h3 className="text-lg font-semibold text-gray-900">Messages</h3>
                <p className="text-gray-600">Chat with healthcare providers</p>
              </div>
            </div>
          </div>
        </div>

        {/* Dashboard Data */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Recent Records</h2>
          
          {loading && <div className="p-6 text-gray-600">⏳ Loading dashboard...</div>}
          
          {error && <div className="p-6 text-red-600">⚠️ Error: {error}</div>}
          
          {!loading && !error && (
            <div className="overflow-x-auto">
              <table className="min-w-full text-sm text-left">
                <thead className="bg-gray-100 border-b">
                  <tr>
                    <th className="px-4 py-3">ID</th>
                    <th className="px-4 py-3">Name</th>
                    <th className="px-4 py-3">Age</th>
                    <th className="px-4 py-3">Past Pregnancies</th>
                    <th className="px-4 py-3">Mother BG</th>
                    <th className="px-4 py-3">Father BG</th>
                    <th className="px-4 py-3">Created At</th>
                    <th className="px-4 py-3">Surveyed</th>
                  </tr>
                </thead>
                <tbody>
                  {data.length === 0 ? (
                    <tr>
                      <td className="px-4 py-3 text-center text-gray-500" colSpan="8">
                        No records found
                      </td>
                    </tr>
                  ) : (
                    data.slice(0, 10).map((row) => {
                      const createdAt = new Date(row.created_at);
                      return (
                        <tr
                          key={row.id}
                          className="hover:bg-gray-50 border-b last:border-none"
                        >
                          <td className="px-4 py-3">{row.id}</td>
                          <td className="px-4 py-3">{row.name}</td>
                          <td className="px-4 py-3">{row.age}</td>
                          <td className="px-4 py-3">{row.past_pregnancy_count}</td>
                          <td className="px-4 py-3">{row.blood_group_mother}</td>
                          <td className="px-4 py-3">{row.blood_group_father}</td>
                          <td className="px-4 py-3 text-gray-500">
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
                            >
                              {row.surveyed && (
                                <span className="text-white font-bold">✓</span>
                              )}
                            </button>
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
      </div>
    </div>
  );
}