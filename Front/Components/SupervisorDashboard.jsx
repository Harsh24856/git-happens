import { useState, useEffect } from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../src/contexts/AuthContext";

export default function SupervisorDashboard() {
  const { user, loading: authLoading } = useAuth();
  const [activeTab, setActiveTab] = useState("overview");
  const [alerts, setAlerts] = useState([]);
  const [fieldWorkers, setFieldWorkers] = useState([]);
  const [metrics, setMetrics] = useState({});

  if (authLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  if (!user) return <Navigate to="/signin" replace />;

  useEffect(() => {
    // Simulate loading supervisor data
    loadSupervisorData();
  }, []);

  const loadSupervisorData = () => {
    // Mock data for demonstration
    setAlerts([
      {
        id: 1,
        type: "high-risk",
        patient: "Patient #1234",
        fieldWorker: "Priya Sharma",
        message: "Severe hypertension detected (180/110)",
        timestamp: "2024-01-20T10:30:00Z",
        status: "pending"
      },
      {
        id: 2,
        type: "referral",
        patient: "Patient #1235",
        fieldWorker: "Anjali Patel",
        message: "Urgent referral needed for gestational diabetes",
        timestamp: "2024-01-20T09:15:00Z",
        status: "acknowledged"
      },
      {
        id: 3,
        type: "system",
        patient: null,
        fieldWorker: "Meera Singh",
        message: "Device offline for 48+ hours",
        timestamp: "2024-01-19T16:00:00Z",
        status: "pending"
      }
    ]);

    setFieldWorkers([
      {
        id: 1,
        name: "Priya Sharma",
        area: "Sector 12, Noida",
        status: "active",
        lastSync: "2024-01-20T11:00:00Z",
        patientsToday: 8,
        highRiskCases: 2,
        deviceStatus: "online"
      },
      {
        id: 2,
        name: "Anjali Patel",
        area: "Gurgaon Village",
        status: "active",
        lastSync: "2024-01-20T10:45:00Z",
        patientsToday: 6,
        highRiskCases: 1,
        deviceStatus: "online"
      },
      {
        id: 3,
        name: "Meera Singh",
        area: "Faridabad Rural",
        status: "offline",
        lastSync: "2024-01-18T14:30:00Z",
        patientsToday: 0,
        highRiskCases: 0,
        deviceStatus: "offline"
      }
    ]);

    setMetrics({
      totalScreenings: 156,
      highRiskCases: 23,
      referralsMade: 18,
      followUpsDue: 34,
      activeFieldWorkers: 12,
      offlineDevices: 2
    });
  };

  const tabs = [
    { id: "overview", title: "Overview", icon: "📊" },
    { id: "alerts", title: "Alerts", icon: "🚨" },
    { id: "fieldworkers", title: "Field Workers", icon: "👩‍⚕️" },
    { id: "reports", title: "Reports", icon: "📈" },
    { id: "settings", title: "Settings", icon: "⚙️" }
  ];

  const getAlertColor = (type) => {
    switch (type) {
      case "high-risk": return "red";
      case "referral": return "orange";
      case "system": return "blue";
      default: return "gray";
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "active": return "green";
      case "offline": return "red";
      case "pending": return "yellow";
      default: return "gray";
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 py-8">
      <div className="max-w-7xl mx-auto p-6">
        <div className="bg-white shadow-xl rounded-2xl overflow-hidden border border-gray-100">
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-600 to-purple-700 px-6 py-8">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-white mb-2">
                  Supervisor Dashboard
                </h1>
                <p className="text-blue-100">
                  Monitor field operations and manage maternal health screening programs
                </p>
              </div>
              <div className="text-right">
                <div className="text-white/80 text-sm">Last Updated</div>
                <div className="text-white font-medium">
                  {new Date().toLocaleString()}
                </div>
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
            {activeTab === "overview" && (
              <div className="space-y-6">
                {/* Key Metrics */}
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                  <div className="bg-gradient-to-r from-blue-50 to-blue-100 p-4 rounded-lg border border-blue-200">
                    <div className="text-2xl font-bold text-blue-700">{metrics.totalScreenings}</div>
                    <div className="text-sm text-blue-600">Total Screenings</div>
                  </div>
                  <div className="bg-gradient-to-r from-red-50 to-red-100 p-4 rounded-lg border border-red-200">
                    <div className="text-2xl font-bold text-red-700">{metrics.highRiskCases}</div>
                    <div className="text-sm text-red-600">High Risk Cases</div>
                  </div>
                  <div className="bg-gradient-to-r from-orange-50 to-orange-100 p-4 rounded-lg border border-orange-200">
                    <div className="text-2xl font-bold text-orange-700">{metrics.referralsMade}</div>
                    <div className="text-sm text-orange-600">Referrals Made</div>
                  </div>
                  <div className="bg-gradient-to-r from-yellow-50 to-yellow-100 p-4 rounded-lg border border-yellow-200">
                    <div className="text-2xl font-bold text-yellow-700">{metrics.followUpsDue}</div>
                    <div className="text-sm text-yellow-600">Follow-ups Due</div>
                  </div>
                  <div className="bg-gradient-to-r from-green-50 to-green-100 p-4 rounded-lg border border-green-200">
                    <div className="text-2xl font-bold text-green-700">{metrics.activeFieldWorkers}</div>
                    <div className="text-sm text-green-600">Active Workers</div>
                  </div>
                  <div className="bg-gradient-to-r from-gray-50 to-gray-100 p-4 rounded-lg border border-gray-200">
                    <div className="text-2xl font-bold text-gray-700">{metrics.offlineDevices}</div>
                    <div className="text-sm text-gray-600">Offline Devices</div>
                  </div>
                </div>

                {/* Recent Alerts */}
                <div className="bg-white border border-gray-200 rounded-lg p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Alerts</h3>
                  <div className="space-y-3">
                    {alerts.slice(0, 3).map((alert) => (
                      <div key={alert.id} className={`p-3 border-l-4 border-${getAlertColor(alert.type)}-400 bg-${getAlertColor(alert.type)}-50 rounded-r-lg`}>
                        <div className="flex justify-between items-start">
                          <div>
                            <p className="font-medium text-gray-900">{alert.message}</p>
                            <p className="text-sm text-gray-600">
                              {alert.patient && `${alert.patient} • `}
                              Field Worker: {alert.fieldWorker}
                            </p>
                          </div>
                          <span className="text-xs text-gray-500">
                            {new Date(alert.timestamp).toLocaleTimeString()}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === "alerts" && (
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <h3 className="text-lg font-semibold text-gray-900">All Alerts</h3>
                  <div className="flex gap-2">
                    <button className="px-4 py-2 bg-red-100 text-red-700 rounded-lg text-sm font-medium">
                      High Risk ({alerts.filter(a => a.type === 'high-risk').length})
                    </button>
                    <button className="px-4 py-2 bg-orange-100 text-orange-700 rounded-lg text-sm font-medium">
                      Referrals ({alerts.filter(a => a.type === 'referral').length})
                    </button>
                    <button className="px-4 py-2 bg-blue-100 text-blue-700 rounded-lg text-sm font-medium">
                      System ({alerts.filter(a => a.type === 'system').length})
                    </button>
                  </div>
                </div>

                <div className="space-y-3">
                  {alerts.map((alert) => (
                    <div key={alert.id} className="bg-white border border-gray-200 rounded-lg p-4">
                      <div className="flex justify-between items-start">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <span className={`px-2 py-1 text-xs font-medium rounded-full bg-${getAlertColor(alert.type)}-100 text-${getAlertColor(alert.type)}-700`}>
                              {alert.type.toUpperCase()}
                            </span>
                            <span className={`px-2 py-1 text-xs font-medium rounded-full bg-${getStatusColor(alert.status)}-100 text-${getStatusColor(alert.status)}-700`}>
                              {alert.status.toUpperCase()}
                            </span>
                          </div>
                          <p className="font-medium text-gray-900 mb-1">{alert.message}</p>
                          <p className="text-sm text-gray-600">
                            {alert.patient && `Patient: ${alert.patient} • `}
                            Field Worker: {alert.fieldWorker} • 
                            {new Date(alert.timestamp).toLocaleString()}
                          </p>
                        </div>
                        <div className="flex gap-2">
                          <button className="px-3 py-1 bg-blue-600 text-white text-sm rounded hover:bg-blue-700">
                            Review
                          </button>
                          <button className="px-3 py-1 bg-green-600 text-white text-sm rounded hover:bg-green-700">
                            Resolve
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === "fieldworkers" && (
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <h3 className="text-lg font-semibold text-gray-900">Field Worker Status</h3>
                  <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                    Add New Worker
                  </button>
                </div>

                <div className="grid gap-4">
                  {fieldWorkers.map((worker) => (
                    <div key={worker.id} className="bg-white border border-gray-200 rounded-lg p-6">
                      <div className="flex justify-between items-start">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <h4 className="text-lg font-semibold text-gray-900">{worker.name}</h4>
                            <span className={`px-2 py-1 text-xs font-medium rounded-full bg-${getStatusColor(worker.status)}-100 text-${getStatusColor(worker.status)}-700`}>
                              {worker.status.toUpperCase()}
                            </span>
                            <span className={`px-2 py-1 text-xs font-medium rounded-full bg-${worker.deviceStatus === 'online' ? 'green' : 'red'}-100 text-${worker.deviceStatus === 'online' ? 'green' : 'red'}-700`}>
                              {worker.deviceStatus.toUpperCase()}
                            </span>
                          </div>
                          <p className="text-gray-600 mb-3">Area: {worker.area}</p>
                          
                          <div className="grid grid-cols-3 gap-4 text-sm">
                            <div>
                              <span className="text-gray-500">Patients Today:</span>
                              <span className="font-medium ml-2">{worker.patientsToday}</span>
                            </div>
                            <div>
                              <span className="text-gray-500">High Risk Cases:</span>
                              <span className="font-medium ml-2 text-red-600">{worker.highRiskCases}</span>
                            </div>
                            <div>
                              <span className="text-gray-500">Last Sync:</span>
                              <span className="font-medium ml-2">{new Date(worker.lastSync).toLocaleTimeString()}</span>
                            </div>
                          </div>
                        </div>
                        
                        <div className="flex gap-2">
                          <button className="px-3 py-1 bg-blue-100 text-blue-700 text-sm rounded hover:bg-blue-200">
                            Contact
                          </button>
                          <button className="px-3 py-1 bg-green-100 text-green-700 text-sm rounded hover:bg-green-200">
                            View Cases
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === "reports" && (
              <div className="space-y-6">
                <h3 className="text-lg font-semibold text-gray-900">System Reports</h3>
                
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="bg-white border border-gray-200 rounded-lg p-6">
                    <h4 className="font-semibold text-gray-900 mb-4">Performance Metrics</h4>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Screening Completion Rate</span>
                        <span className="font-medium">94%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">High-Risk Detection Rate</span>
                        <span className="font-medium">15%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Referral Follow-up Rate</span>
                        <span className="font-medium">87%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Data Sync Success Rate</span>
                        <span className="font-medium">98%</span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white border border-gray-200 rounded-lg p-6">
                    <h4 className="font-semibold text-gray-900 mb-4">Government Integration</h4>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Records Synced Today</span>
                        <span className="font-medium">142</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Pending Uploads</span>
                        <span className="font-medium text-orange-600">8</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">System Compliance</span>
                        <span className="font-medium text-green-600">100%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Last Government Sync</span>
                        <span className="font-medium">2 hours ago</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex gap-4">
                  <button className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                    Generate Weekly Report
                  </button>
                  <button className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700">
                    Export Data
                  </button>
                  <button className="px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700">
                    Government Sync
                  </button>
                </div>
              </div>
            )}

            {activeTab === "settings" && (
              <div className="space-y-6">
                <h3 className="text-lg font-semibold text-gray-900">System Settings</h3>
                
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="bg-white border border-gray-200 rounded-lg p-6">
                    <h4 className="font-semibold text-gray-900 mb-4">Alert Thresholds</h4>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          High Risk BP Threshold
                        </label>
                        <input 
                          type="text" 
                          defaultValue="140/90"
                          className="w-full p-2 border border-gray-300 rounded-lg"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Device Offline Alert (hours)
                        </label>
                        <input 
                          type="number" 
                          defaultValue="24"
                          className="w-full p-2 border border-gray-300 rounded-lg"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="bg-white border border-gray-200 rounded-lg p-6">
                    <h4 className="font-semibold text-gray-900 mb-4">Sync Settings</h4>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Auto Sync Interval (minutes)
                        </label>
                        <input 
                          type="number" 
                          defaultValue="30"
                          className="w-full p-2 border border-gray-300 rounded-lg"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Government API Endpoint
                        </label>
                        <input 
                          type="text" 
                          defaultValue="https://api.gov.health.in/maternal"
                          className="w-full p-2 border border-gray-300 rounded-lg"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <button className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                  Save Settings
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}