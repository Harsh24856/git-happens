// src/pages/SupervisorDashboard.jsx
import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";

const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:3000";

export default function SupervisorDashboard({ user }) {
  const [activeTab, setActiveTab] = useState("overview");
  const [alerts, setAlerts] = useState([]);
  const [fieldWorkers, setFieldWorkers] = useState([]);
  const [metrics, setMetrics] = useState({});
  // merged table state
  const [last20, setLast20] = useState([]);
  const [last20Loading, setLast20Loading] = useState(true);
  const [last20Error, setLast20Error] = useState("");

  // Post-delivery list state
  const [postDeliveries, setPostDeliveries] = useState([]);
  const [pdLoading, setPdLoading] = useState(false);
  const [pdError, setPdError] = useState("");
  const [pdPage, setPdPage] = useState(1);
  const [pdPageSize] = useState(25);
  const [pdTotal, setPdTotal] = useState(0);

  // Add Worker modal state
  const [showAddModal, setShowAddModal] = useState(false);
  const [addForm, setAddForm] = useState({
    name: "",
    area: "",
    status: "active", // active | inactive | offline
    deviceStatus: "online", // online | offline
    patientsToday: 0,
    highRiskCases: 0,
  });
  const [addError, setAddError] = useState("");
  const [addSubmitting, setAddSubmitting] = useState(false);

  // Redirect to signin if no user
  if (!user) return <Navigate to="/signin" replace />;

  useEffect(() => {
    loadSupervisorData();
    loadLast20();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    // load post-delivery data only when that tab is active
    if (activeTab === "postdeliveries") {
      fetchPostDeliveries(pdPage, pdPageSize);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeTab, pdPage]);

  async function loadSupervisorData() {
    try {
      const token = localStorage.getItem("token") || "";
      const res = await fetch(`${API_BASE}/supervisor/dashboard`, {
        headers: {
          "Content-Type": "application/json",
          Authorization: token ? `Bearer ${token}` : "",
        },
      });
      if (res.ok) {
        const data = await res.json();
        setAlerts(data.alerts || []);
        setFieldWorkers(data.fieldWorkers || []);
        setMetrics(data.metrics || {});
        return;
      } else {
        console.warn("Supervisor fetch returned non-OK:", res.status);
      }
    } catch (err) {
      console.warn("Supervisor fetch failed, using mock data:", err && err.message);
    }

    // fallback mock
    setAlerts([
      {
        id: 1,
        type: "high-risk",
        patient: "Patient #1234",
        fieldWorker: "Priya Sharma",
        message: "Severe hypertension detected (180/110)",
        timestamp: "2024-01-20T10:30:00Z",
        status: "pending",
      },
      {
        id: 2,
        type: "referral",
        patient: "Patient #1235",
        fieldWorker: "Anjali Patel",
        message: "Urgent referral needed for gestational diabetes",
        timestamp: "2024-01-20T09:15:00Z",
        status: "acknowledged",
      },
      {
        id: 3,
        type: "system",
        patient: null,
        fieldWorker: "Meera Singh",
        message: "Device offline for 48+ hours",
        timestamp: "2024-01-19T16:00:00Z",
        status: "pending",
      },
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
        deviceStatus: "online",
      },
      {
        id: 2,
        name: "Anjali Patel",
        area: "Gurgaon Village",
        status: "active",
        lastSync: "2024-01-20T10:45:00Z",
        patientsToday: 6,
        highRiskCases: 1,
        deviceStatus: "online",
      },
      {
        id: 3,
        name: "Meera Singh",
        area: "Faridabad Rural",
        status: "offline",
        lastSync: "2024-01-18T14:30:00Z",
        patientsToday: 0,
        highRiskCases: 0,
        deviceStatus: "offline",
      },
    ]);

    setMetrics({
      totalScreenings: 156,
      highRiskCases: 23,
      referralsMade: 18,
      followUpsDue: 34,
      activeFieldWorkers: 12,
      offlineDevices: 2,
    });
  }

  // load last 20 insertions
  async function loadLast20() {
    setLast20Loading(true);
    setLast20Error("");
    try {
      const token = localStorage.getItem("token") || "";
      const res = await fetch(`${API_BASE}/dashboard/last20`, {
        headers: {
          "Content-Type": "application/json",
          Authorization: token ? `Bearer ${token}` : "",
        },
      });
      if (!res.ok) throw new Error(`HTTP error ${res.status}`);
      const json = await res.json();
      setLast20(json.data || []);
    } catch (err) {
      setLast20Error(err.message || "Failed to load data");
      setLast20([]);
    } finally {
      setLast20Loading(false);
    }
  }

  const markSurveyed = async (id) => {
    try {
      const token = localStorage.getItem("token") || "";
      const res = await fetch(`${API_BASE}/dashboard/survey/${id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: token ? `Bearer ${token}` : "",
        },
      });
      if (res.ok) {
        setLast20((prev) => prev.map((row) => (row.id === id ? { ...row, surveyed: true } : row)));
      } else {
        console.warn("Failed to mark surveyed:", res.status);
      }
    } catch (err) {
      console.error("Failed to update surveyed:", err);
    }
  };

  // Add worker helpers
  function resetAddForm() {
    setAddForm({
      name: "",
      area: "",
      status: "active",
      deviceStatus: "online",
      patientsToday: 0,
      highRiskCases: 0,
    });
    setAddError("");
  }

  function validateAddForm() {
    if (!addForm.name.trim()) return "Name is required";
    if (!addForm.area.trim()) return "Area is required";
    if (!["active", "inactive", "offline"].includes(addForm.status)) return "Invalid status";
    if (!["online", "offline"].includes(addForm.deviceStatus)) return "Invalid device status";
    if (isNaN(addForm.patientsToday) || addForm.patientsToday < 0) return "Patients Today must be 0 or more";
    if (isNaN(addForm.highRiskCases) || addForm.highRiskCases < 0) return "High Risk Cases must be 0 or more";
    return null;
  }

  async function submitAddWorker(e) {
    e && e.preventDefault();
    setAddError("");
    const validationErr = validateAddForm();
    if (validationErr) {
      setAddError(validationErr);
      return;
    }

    const newWorkerPayload = {
      name: addForm.name.trim(),
      area: addForm.area.trim(),
      status: addForm.status,
      deviceStatus: addForm.deviceStatus,
      patientsToday: Number(addForm.patientsToday),
      highRiskCases: Number(addForm.highRiskCases),
    };

    // optimistic UI: create a temporary id
    const tempId = `temp-${Date.now()}`;
    const optimisticWorker = { id: tempId, lastSync: new Date().toISOString(), ...newWorkerPayload };

    setAddSubmitting(true);
    setFieldWorkers((prev) => [optimisticWorker, ...prev]);
    setShowAddModal(false);

    try {
      const token = localStorage.getItem("token") || "";
      const res = await fetch(`${API_BASE}/supervisor/fieldworkers`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: token ? `Bearer ${token}` : "",
        },
        body: JSON.stringify(newWorkerPayload),
      });

      if (!res.ok) {
        // remove optimistic item
        setFieldWorkers((prev) => prev.filter((w) => w.id !== tempId));
        const errText = await res.text().catch(() => res.statusText || "Failed");
        setAddError(`Server error: ${res.status} ${errText}`);
        return;
      }

      const created = await res.json();
      // replace optimistic item with server-provided item (or merge)
      setFieldWorkers((prev) =>
        prev.map((w) => (w.id === tempId ? { ...created, lastSync: created.lastSync || new Date().toISOString() } : w))
      );
      resetAddForm();
    } catch (err) {
      // fallback: remove optimistic and show error
      setFieldWorkers((prev) => prev.filter((w) => w.id !== tempId));
      setAddError(err.message || "Failed to add worker");
    } finally {
      setAddSubmitting(false);
    }
  }

  // fetch post-delivery data (paginated)
  async function fetchPostDeliveries(page = 1, pageSize = 25) {
    setPdLoading(true);
    setPdError("");
    try {
      const token = localStorage.getItem("token") || "";
      const offset = (page - 1) * pageSize;
      const url = `${API_BASE}/post-delivery?limit=${pageSize}&offset=${offset}`;
      const res = await fetch(url, {
        headers: {
          "Content-Type": "application/json",
          Authorization: token ? `Bearer ${token}` : "",
        },
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const json = await res.json();
      // json expected: { ok: true, data: [...], total, limit, offset }
      setPostDeliveries(json.data || []);
      setPdTotal(Number(json.total || 0));
    } catch (err) {
      setPostDeliveries([]);
      setPdError(err.message || "Failed to load post-deliveries");
    } finally {
      setPdLoading(false);
    }
  }

  // Tabs / helpers for colors (avoid dynamic Tailwind classes)
  const tabs = [
    { id: "overview", title: "Overview", icon: "📊" },
    { id: "alerts", title: "Alerts", icon: "🚨" },
    { id: "fieldworkers", title: "Field Workers", icon: "👩‍⚕️" },
    { id: "reports", title: "Reports", icon: "📈" },
    { id: "postdeliveries", title: "Post-Delivery", icon: "🤱" },
    { id: "settings", title: "Settings", icon: "⚙️" },
  ];

  const getAlertColor = (type) => {
    switch (type) {
      case "high-risk":
        return "red";
      case "referral":
        return "orange";
      case "system":
        return "blue";
      default:
        return "gray";
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "active":
        return "green";
      case "offline":
        return "red";
      case "pending":
        return "yellow";
      default:
        return "gray";
    }
  };

  function statusBadgeClass(status) {
    // returns "bg-xxx-100 text-xxx-700" strings (hard-coded for Tailwind)
    const color = getStatusColor(status);
    if (color === "green") return "bg-green-100 text-green-700";
    if (color === "red") return "bg-red-100 text-red-700";
    if (color === "yellow") return "bg-yellow-100 text-yellow-700";
    return "bg-gray-100 text-gray-700";
  }

  function deviceBadgeClass(deviceStatus) {
    if (deviceStatus === "online") return "bg-green-100 text-green-700";
    if (deviceStatus === "offline") return "bg-red-100 text-red-700";
    return "bg-gray-100 text-gray-700";
  }

  function alertTypeClass(type) {
    const color = getAlertColor(type);
    if (color === "red") return "bg-red-100 text-red-700 border-red-400";
    if (color === "orange") return "bg-orange-100 text-orange-700 border-orange-400";
    return "bg-blue-100 text-blue-700 border-blue-400";
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 py-8">
      <div className="max-w-7xl mx-auto p-6">
        <div className="bg-white shadow-xl rounded-2xl overflow-hidden border border-gray-100">
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-600 to-purple-700 px-6 py-8">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-white mb-2">Supervisor Dashboard</h1>
                <p className="text-blue-100">
                  Monitor field operations and manage maternal health screening programs
                </p>
              </div>
              <div className="text-right">
                <div className="text-white/80 text-sm">Last Updated</div>
                <div className="text-white font-medium">{new Date().toLocaleString()}</div>
              </div>
            </div>
          </div>

          {/* Navigation Tabs */}
          <div className="border-b border-gray-200">
            <nav className="flex space-x-6 px-6 overflow-x-auto">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`py-4 px-2 border-b-2 font-medium text-sm transition-colors duration-200 ${
                    activeTab === tab.id
                      ? "border-blue-500 text-blue-600"
                      : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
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
                      <div
                        key={alert.id}
                        className={`p-3 border-l-4 ${alertTypeClass(alert.type)} rounded-r-lg`}
                      >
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
                      High Risk ({alerts.filter((a) => a.type === "high-risk").length})
                    </button>
                    <button className="px-4 py-2 bg-orange-100 text-orange-700 rounded-lg text-sm font-medium">
                      Referrals ({alerts.filter((a) => a.type === "referral").length})
                    </button>
                    <button className="px-4 py-2 bg-blue-100 text-blue-700 rounded-lg text-sm font-medium">
                      System ({alerts.filter((a) => a.type === "system").length})
                    </button>
                  </div>
                </div>

                <div className="space-y-3">
                  {alerts.map((alert) => (
                    <div key={alert.id} className="bg-white border border-gray-200 rounded-lg p-4">
                      <div className="flex justify-between items-start">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <span className={`px-2 py-1 text-xs font-medium rounded-full ${alertTypeClass(alert.type).split(" ").slice(0,2).join(" ")}`}>
                              {alert.type.toUpperCase()}
                            </span>
                            <span className={`px-2 py-1 text-xs font-medium rounded-full ${statusBadgeClass(alert.status)}`}>
                              {alert.status.toUpperCase()}
                            </span>
                          </div>
                          <p className="font-medium text-gray-900 mb-1">{alert.message}</p>
                          <p className="text-sm text-gray-600">
                            {alert.patient && `Patient: ${alert.patient} • `}
                            Field Worker: {alert.fieldWorker} • {new Date(alert.timestamp).toLocaleString()}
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
                  <button
                    onClick={() => {
                      resetAddForm();
                      setShowAddModal(true);
                    }}
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                  >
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
                            <span className={`px-2 py-1 text-xs font-medium rounded-full ${statusBadgeClass(worker.status)}`}>
                              {worker.status.toUpperCase()}
                            </span>
                            <span className={`px-2 py-1 text-xs font-medium rounded-full ${deviceBadgeClass(worker.deviceStatus)}`}>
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
                              <span className="font-medium ml-2">{worker.lastSync ? new Date(worker.lastSync).toLocaleTimeString() : "-"}</span>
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
                  <button className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700">Generate Weekly Report</button>
                  <button className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700">Export Data</button>
                  <button className="px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700">Government Sync</button>
                </div>

                {/* ------ Insert merged "Last 20 Insertions" table here ----- */}
                <div className="mt-6 bg-white border border-gray-200 rounded-lg p-6">
                  <h4 className="font-semibold text-gray-900 mb-4">📊 Last 20 Insertions</h4>

                  {last20Loading ? (
                    <div className="text-gray-600">⏳ Loading...</div>
                  ) : last20Error ? (
                    <div className="text-red-600">⚠️ {last20Error}</div>
                  ) : (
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
                            <th className="px-4 py-3">Mother Medical BG</th>
                            <th className="px-4 py-3">Father Medical BG</th>
                            <th className="px-4 py-3">Delivery Type</th>
                            <th className="px-4 py-3">Haemoglobin</th>
                            <th className="px-4 py-3">Created At</th>
                            <th className="px-4 py-3">Reminder Date</th>
                            <th className="px-4 py-3">Surveyed</th>
                          </tr>
                        </thead>
                        <tbody>
                          {last20.length === 0 ? (
                            <tr>
                              <td className="px-4 py-3 text-center text-gray-500" colSpan="13">No rows found</td>
                            </tr>
                          ) : (
                            last20.map((row) => {
                              const createdAt = new Date(row.created_at);
                              const reminderDate = new Date(createdAt);
                              reminderDate.setMonth(reminderDate.getMonth() + 9);

                              return (
                                <tr key={row.id} className="hover:bg-gray-50 border-b last:border-none">
                                  <td className="px-4 py-3">{row.id}</td>
                                  <td className="px-4 py-3">{row.name}</td>
                                  <td className="px-4 py-3">{row.age}</td>
                                  <td className="px-4 py-3">{row.past_pregnancy_count}</td>
                                  <td className="px-4 py-3">{row.blood_group_mother}</td>
                                  <td className="px-4 py-3">{row.blood_group_father}</td>
                                  <td className="px-4 py-3">{row.medical_bg_mother}</td>
                                  <td className="px-4 py-3">{row.medical_bg_father}</td>
                                  <td className="px-4 py-3">{row.delivery_type}</td>
                                  <td className="px-4 py-3">{row.haemoglobin}</td>
                                  <td className="px-4 py-3 text-gray-500">{createdAt.toLocaleDateString()}</td>
                                  <td className={`px-4 py-3 font-semibold ${reminderDate < new Date() ? "text-red-600" : "text-blue-600"}`}>{reminderDate.toLocaleDateString()}</td>
                                  <td className="px-4 py-3 text-center">
                                    <button
                                      onClick={() => markSurveyed(row.id)}
                                      disabled={row.surveyed}
                                      className={`w-7 h-7 rounded-full border flex items-center justify-center transition-colors ${row.surveyed ? "bg-green-500 border-green-600 cursor-default" : "bg-white border-gray-400 hover:bg-green-100"}`}
                                    >
                                      {row.surveyed && <span className="text-white font-bold">✓</span>}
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
            )}

            {activeTab === "postdeliveries" && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-gray-900">Post-Delivery Records</h3>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => fetchPostDeliveries(pdPage, pdPageSize)}
                      className="px-4 py-2 bg-blue-100 text-blue-700 rounded-lg text-sm"
                    >
                      Refresh
                    </button>
                    <div className="text-sm text-gray-600">
                      Showing page {pdPage} — {pdTotal} total
                    </div>
                  </div>
                </div>

                <div className="bg-white border border-gray-200 rounded-lg p-4">
                  {pdLoading ? (
                    <div className="text-gray-600">⏳ Loading post-delivery records...</div>
                  ) : pdError ? (
                    <div className="text-red-600">⚠️ {pdError}</div>
                  ) : postDeliveries.length === 0 ? (
                    <div className="text-gray-600">No records found.</div>
                  ) : (
                    <div className="overflow-x-auto">
                      <table className="min-w-full text-sm text-left">
                        <thead className="bg-gray-100 border-b">
                          <tr>
                            <th className="px-3 py-2">ID</th>
                            <th className="px-3 py-2">Mother</th>
                            <th className="px-3 py-2">Delivery Date</th>
                            <th className="px-3 py-2">Child Kg</th>
                            <th className="px-3 py-2">Complications</th>
                            <th className="px-3 py-2">Child Diseases</th>
                            <th className="px-3 py-2">Submitted At</th>
                            <th className="px-3 py-2">External ID</th>
                          </tr>
                        </thead>
                        <tbody>
                          {postDeliveries.map((r) => {
                            const created = r.created_at ? new Date(r.created_at) : null;
                            const submitted = r.submitted_at ? new Date(r.submitted_at) : null;
                            const diseases =
                              Array.isArray(r.child_diseases_array) && r.child_diseases_array.length
                                ? r.child_diseases_array.join(", ")
                                : r.child_diseases || "-";
                            return (
                              <tr key={r.id} className="hover:bg-gray-50 border-b">
                                <td className="px-3 py-2 align-top">{r.id}</td>
                                <td className="px-3 py-2 align-top">{r.mother_name || "-"}</td>
                                <td className="px-3 py-2 align-top">{r.delivery_date ? new Date(r.delivery_date).toLocaleDateString() : "-"}</td>
                                <td className="px-3 py-2 align-top">{r.child_weight_kg ?? "-"}</td>
                                <td className="px-3 py-2 align-top">{r.complications || "-"}</td>
                                <td className="px-3 py-2 align-top">{diseases}</td>
                                <td className="px-3 py-2 align-top">{submitted ? submitted.toLocaleString() : (created ? created.toLocaleString() : "-")}</td>
                                <td className="px-3 py-2 align-top">{r.external_id || "-"}</td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  )}

                  {/* Pagination controls */}
                  <div className="mt-4 flex items-center justify-between">
                    <div className="text-sm text-gray-600">
                      {pdTotal > 0 ? `Showing ${Math.min((pdPage - 1) * pdPageSize + 1, pdTotal)}–${Math.min(pdPage * pdPageSize, pdTotal)} of ${pdTotal}` : ""}
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setPdPage((p) => Math.max(1, p - 1))}
                        disabled={pdPage === 1}
                        className={`px-3 py-1 rounded-lg text-sm ${pdPage === 1 ? "bg-gray-100 text-gray-400" : "bg-white border border-gray-300 hover:bg-gray-50"}`}
                      >
                        Prev
                      </button>
                      <button
                        onClick={() => {
                          const maxPage = Math.max(1, Math.ceil(pdTotal / pdPageSize));
                          setPdPage((p) => Math.min(maxPage, p + 1));
                        }}
                        disabled={pdPage * pdPageSize >= pdTotal}
                        className={`px-3 py-1 rounded-lg text-sm ${pdPage * pdPageSize >= pdTotal ? "bg-gray-100 text-gray-400" : "bg-white border border-gray-300 hover:bg-gray-50"}`}
                      >
                        Next
                      </button>
                    </div>
                  </div>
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
                        <input type="text" defaultValue="140/90" className="w-full p-2 border border-gray-300 rounded-lg" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Device Offline Alert (hours)
                        </label>
                        <input type="number" defaultValue="24" className="w-full p-2 border border-gray-300 rounded-lg" />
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
                        <input type="number" defaultValue="30" className="w-full p-2 border border-gray-300 rounded-lg" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Government API Endpoint
                        </label>
                        <input type="text" defaultValue="https://api.gov.health.in/maternal" className="w-full p-2 border border-gray-300 rounded-lg" />
                      </div>
                    </div>
                  </div>
                </div>

                <button className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700">Save Settings</button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ---------- Add Worker Modal ---------- */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
          <div
            className="fixed inset-0 bg-black/40"
            onClick={() => {
              setShowAddModal(false);
            }}
          />
          <div className="relative max-w-2xl w-full bg-white rounded-lg shadow-lg border p-6 z-10">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Add New Field Worker</h3>
              <button
                onClick={() => setShowAddModal(false)}
                className="text-gray-500 hover:text-gray-700"
                aria-label="Close"
              >
                ✕
              </button>
            </div>

            <form onSubmit={submitAddWorker} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700">Full Name</label>
                  <input
                    type="text"
                    value={addForm.name}
                    onChange={(e) => setAddForm((s) => ({ ...s, name: e.target.value }))}
                    className="mt-1 w-full p-2 border border-gray-300 rounded-lg"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700">Area</label>
                  <input
                    type="text"
                    value={addForm.area}
                    onChange={(e) => setAddForm((s) => ({ ...s, area: e.target.value }))}
                    className="mt-1 w-full p-2 border border-gray-300 rounded-lg"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700">Status</label>
                  <select
                    value={addForm.status}
                    onChange={(e) => setAddForm((s) => ({ ...s, status: e.target.value }))}
                    className="mt-1 w-full p-2 border border-gray-300 rounded-lg"
                  >
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                    <option value="offline">Offline</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700">Device Status</label>
                  <select
                    value={addForm.deviceStatus}
                    onChange={(e) => setAddForm((s) => ({ ...s, deviceStatus: e.target.value }))}
                    className="mt-1 w-full p-2 border border-gray-300 rounded-lg"
                  >
                    <option value="online">Online</option>
                    <option value="offline">Offline</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700">Patients Today</label>
                  <input
                    type="number"
                    min="0"
                    value={addForm.patientsToday}
                    onChange={(e) => setAddForm((s) => ({ ...s, patientsToday: Number(e.target.value) }))}
                    className="mt-1 w-full p-2 border border-gray-300 rounded-lg"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">High Risk Cases</label>
                <input
                  type="number"
                  min="0"
                  value={addForm.highRiskCases}
                  onChange={(e) => setAddForm((s) => ({ ...s, highRiskCases: Number(e.target.value) }))}
                  className="mt-1 w-40 p-2 border border-gray-300 rounded-lg"
                />
              </div>

              {addError && <div className="text-red-600 text-sm">{addError}</div>}

              <div className="flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setShowAddModal(false);
                  }}
                  className="px-4 py-2 bg-gray-100 rounded-lg hover:bg-gray-200"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={addSubmitting}
                  className={`px-4 py-2 rounded-lg text-white ${addSubmitting ? "bg-gray-400" : "bg-blue-600 hover:bg-blue-700"}`}
                >
                  {addSubmitting ? "Adding..." : "Add Worker"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}