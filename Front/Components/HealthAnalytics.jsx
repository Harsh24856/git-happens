import { useState, useEffect } from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../src/contexts/AuthContext";
import { supabase } from "../src/lib/supabase";

export default function HealthAnalytics() {
  const { user, loading: authLoading } = useAuth();
  const [analytics, setAnalytics] = useState({
    pregnancyRecords: [],
    healthRecords: [],
    symptoms: [],
    appointments: [],
    measurements: []
  });
  const [loading, setLoading] = useState(true);
  const [selectedTimeframe, setSelectedTimeframe] = useState("all");
  const [selectedMetric, setSelectedMetric] = useState("overview");

  if (authLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-indigo-500"></div>
      </div>
    );
  }

  if (!user) return <Navigate to="/signin" replace />;

  useEffect(() => {
    fetchAnalyticsData();
  }, [user, selectedTimeframe]);

  const fetchAnalyticsData = async () => {
    try {
      setLoading(true);
      
      // 🔄 SIMULATED DATA - Replace with real database integration later
      console.log('📊 Using simulated analytics data for timeframe:', selectedTimeframe);
      
      // Simulate pregnancy records
      const mockPregnancyRecords = [
        { id: 1, age: 28, past_pregnancy_count: 0, created_at: '2024-01-15T00:00:00Z' },
        { id: 2, age: 29, past_pregnancy_count: 1, created_at: '2024-01-10T00:00:00Z' }
      ];

      // Simulate health records
      const mockHealthRecords = [
        { 
          id: 1, 
          age: 28, 
          systolic_bp: 120, 
          diastolic_bp: 80, 
          heart_rate: 72, 
          body_temp: 98.6,
          created_at: '2024-01-20T00:00:00Z' 
        },
        { 
          id: 2, 
          age: 28, 
          systolic_bp: 118, 
          diastolic_bp: 78, 
          heart_rate: 75, 
          body_temp: 98.4,
          created_at: '2024-01-18T00:00:00Z' 
        },
        { 
          id: 3, 
          age: 28, 
          systolic_bp: 125, 
          diastolic_bp: 82, 
          heart_rate: 70, 
          body_temp: 98.7,
          created_at: '2024-01-16T00:00:00Z' 
        }
      ];

      // Simulate symptoms
      const mockSymptoms = [
        { id: 1, symptom: 'Morning sickness', severity: 'moderate', logged_at: '2024-01-20T08:00:00Z' },
        { id: 2, symptom: 'Fatigue', severity: 'mild', logged_at: '2024-01-19T14:00:00Z' },
        { id: 3, symptom: 'Back pain', severity: 'mild', logged_at: '2024-01-18T16:00:00Z' },
        { id: 4, symptom: 'Morning sickness', severity: 'mild', logged_at: '2024-01-17T09:00:00Z' },
        { id: 5, symptom: 'Headache', severity: 'moderate', logged_at: '2024-01-16T12:00:00Z' }
      ];

      // Simulate appointments
      const mockAppointments = [
        { 
          id: 1, 
          type: 'Regular Checkup', 
          appointment_date: '2024-01-25T10:00:00Z',
          status: 'completed',
          provider_name: 'Dr. Smith'
        },
        { 
          id: 2, 
          type: 'Ultrasound', 
          appointment_date: '2024-02-15T14:00:00Z',
          status: 'scheduled',
          provider_name: 'Dr. Johnson'
        }
      ];

      setAnalytics({
        pregnancyRecords: mockPregnancyRecords,
        healthRecords: mockHealthRecords,
        symptoms: mockSymptoms,
        appointments: mockAppointments,
        measurements: []
      });

    } catch (err) {
      console.error('Error fetching analytics data:', err);
    } finally {
      setLoading(false);
    }
  };

  const calculateStats = () => {
    const { pregnancyRecords, healthRecords, symptoms, appointments, measurements } = analytics;
    
    // Basic counts
    const totalRecords = pregnancyRecords.length + healthRecords.length;
    const totalSymptoms = symptoms.length;
    const completedAppointments = appointments.filter(apt => apt.status === 'completed').length;
    const upcomingAppointments = appointments.filter(apt => apt.status === 'scheduled' && new Date(apt.appointment_date) > new Date()).length;

    // Health trends
    const avgAge = pregnancyRecords.length > 0 ? 
      pregnancyRecords.reduce((sum, record) => sum + (record.age || 0), 0) / pregnancyRecords.length : 0;

    const avgSystolicBP = healthRecords.length > 0 ?
      healthRecords.reduce((sum, record) => sum + (record.systolic_bp || 0), 0) / healthRecords.length : 0;

    const avgDiastolicBP = healthRecords.length > 0 ?
      healthRecords.reduce((sum, record) => sum + (record.diastolic_bp || 0), 0) / healthRecords.length : 0;

    // Risk analysis
    const highRiskRecords = healthRecords.filter(record => 
      (record.systolic_bp && record.systolic_bp > 140) || 
      (record.diastolic_bp && record.diastolic_bp > 90)
    ).length;

    const riskPercentage = healthRecords.length > 0 ? (highRiskRecords / healthRecords.length) * 100 : 0;

    // Symptom analysis
    const symptomFrequency = {};
    symptoms.forEach(symptom => {
      symptomFrequency[symptom.symptom] = (symptomFrequency[symptom.symptom] || 0) + 1;
    });

    const topSymptoms = Object.entries(symptomFrequency)
      .sort(([,a], [,b]) => b - a)
      .slice(0, 5);

    return {
      totalRecords,
      totalSymptoms,
      completedAppointments,
      upcomingAppointments,
      avgAge: Math.round(avgAge),
      avgSystolicBP: Math.round(avgSystolicBP),
      avgDiastolicBP: Math.round(avgDiastolicBP),
      riskPercentage: Math.round(riskPercentage),
      topSymptoms
    };
  };

  const stats = calculateStats();

  const timeframeOptions = [
    { value: "all", label: "All Time" },
    { value: "3months", label: "Last 3 Months" },
    { value: "month", label: "Last Month" },
    { value: "week", label: "Last Week" }
  ];

  const metricOptions = [
    { value: "overview", label: "Overview", icon: "📊" },
    { value: "vitals", label: "Vital Signs", icon: "💓" },
    { value: "symptoms", label: "Symptoms", icon: "📝" },
    { value: "appointments", label: "Appointments", icon: "📅" },
    { value: "trends", label: "Trends", icon: "📈" }
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-indigo-500"></div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto p-6">
      <div className="bg-white shadow-xl rounded-2xl overflow-hidden border border-indigo-100">
        {/* Header */}
        <div className="bg-gradient-to-r from-indigo-100 to-purple-100 px-6 py-5 border-b border-indigo-100">
          <h2 className="text-2xl font-semibold text-indigo-700 flex items-center gap-3">
            <span className="inline-flex items-center justify-center h-10 w-10">
              📊
            </span>
            Health Analytics Dashboard
            <span className="px-2 py-1 text-xs bg-blue-100 text-blue-700 rounded-full">DEMO</span>
          </h2>
          <p className="text-sm text-indigo-700/70 mt-1">
            Comprehensive insights into your maternal health journey • Currently showing simulated data
          </p>
        </div>

        {/* Controls */}
        <div className="p-6 border-b border-gray-200">
          <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
            <div className="flex gap-4">
              <select
                value={selectedTimeframe}
                onChange={(e) => setSelectedTimeframe(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
              >
                {timeframeOptions.map(option => (
                  <option key={option.value} value={option.value}>{option.label}</option>
                ))}
              </select>
            </div>
            
            <div className="flex gap-2">
              {metricOptions.map(option => (
                <button
                  key={option.value}
                  onClick={() => setSelectedMetric(option.value)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    selectedMetric === option.value
                      ? 'bg-indigo-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  <span className="mr-2">{option.icon}</span>
                  {option.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="p-6">
          {/* Overview Metrics */}
          {selectedMetric === "overview" && (
            <div className="space-y-6">
              {/* Key Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 text-center">
                  <div className="text-2xl font-bold text-blue-600">{stats.totalRecords}</div>
                  <div className="text-sm text-blue-700">Total Records</div>
                </div>
                <div className="bg-green-50 border border-green-200 rounded-xl p-4 text-center">
                  <div className="text-2xl font-bold text-green-600">{stats.completedAppointments}</div>
                  <div className="text-sm text-green-700">Appointments</div>
                </div>
                <div className="bg-purple-50 border border-purple-200 rounded-xl p-4 text-center">
                  <div className="text-2xl font-bold text-purple-600">{stats.totalSymptoms}</div>
                  <div className="text-sm text-purple-700">Symptoms Logged</div>
                </div>
                <div className="bg-orange-50 border border-orange-200 rounded-xl p-4 text-center">
                  <div className="text-2xl font-bold text-orange-600">{stats.upcomingAppointments}</div>
                  <div className="text-sm text-orange-700">Upcoming</div>
                </div>
              </div>

              {/* Health Summary */}
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-white border border-gray-200 rounded-xl p-6">
                  <h3 className="text-lg font-semibold text-gray-800 mb-4">Health Summary</h3>
                  <div className="space-y-3">
                    {stats.avgAge > 0 && (
                      <div className="flex justify-between">
                        <span className="text-gray-600">Average Age:</span>
                        <span className="font-medium">{stats.avgAge} years</span>
                      </div>
                    )}
                    {stats.avgSystolicBP > 0 && (
                      <div className="flex justify-between">
                        <span className="text-gray-600">Avg Blood Pressure:</span>
                        <span className="font-medium">{stats.avgSystolicBP}/{stats.avgDiastolicBP} mmHg</span>
                      </div>
                    )}
                    <div className="flex justify-between">
                      <span className="text-gray-600">Risk Level:</span>
                      <span className={`font-medium ${stats.riskPercentage > 30 ? 'text-red-600' : stats.riskPercentage > 15 ? 'text-yellow-600' : 'text-green-600'}`}>
                        {stats.riskPercentage > 30 ? 'High' : stats.riskPercentage > 15 ? 'Moderate' : 'Low'}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="bg-white border border-gray-200 rounded-xl p-6">
                  <h3 className="text-lg font-semibold text-gray-800 mb-4">Top Symptoms</h3>
                  {stats.topSymptoms.length === 0 ? (
                    <p className="text-gray-500 text-sm">No symptoms logged yet</p>
                  ) : (
                    <div className="space-y-2">
                      {stats.topSymptoms.map(([symptom, count], index) => (
                        <div key={index} className="flex justify-between items-center">
                          <span className="text-gray-700 text-sm">{symptom}</span>
                          <span className="bg-gray-100 text-gray-700 px-2 py-1 rounded-full text-xs">
                            {count}x
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Vital Signs */}
          {selectedMetric === "vitals" && (
            <div className="space-y-6">
              <h3 className="text-xl font-semibold text-gray-800">Vital Signs Tracking</h3>
              {analytics.healthRecords.length === 0 ? (
                <div className="text-center py-12">
                  <div className="text-gray-400 mb-4">
                    <svg className="w-16 h-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                    </svg>
                  </div>
                  <p className="text-gray-500">No vital signs data available for the selected timeframe.</p>
                </div>
              ) : (
                <div className="grid md:grid-cols-2 gap-6">
                  {analytics.healthRecords.slice(0, 6).map((record, index) => (
                    <div key={index} className="bg-white border border-gray-200 rounded-xl p-4">
                      <div className="flex justify-between items-start mb-3">
                        <h4 className="font-medium text-gray-800">Health Record #{index + 1}</h4>
                        <span className="text-sm text-gray-500">
                          {new Date(record.created_at).toLocaleDateString()}
                        </span>
                      </div>
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <span className="text-gray-600">Age:</span>
                          <span className="ml-2 font-medium">{record.age}</span>
                        </div>
                        <div>
                          <span className="text-gray-600">BP:</span>
                          <span className="ml-2 font-medium">{record.systolic_bp}/{record.diastolic_bp}</span>
                        </div>
                        {record.heart_rate && (
                          <div>
                            <span className="text-gray-600">HR:</span>
                            <span className="ml-2 font-medium">{record.heart_rate} bpm</span>
                          </div>
                        )}
                        {record.body_temp && (
                          <div>
                            <span className="text-gray-600">Temp:</span>
                            <span className="ml-2 font-medium">{record.body_temp}°F</span>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Symptoms */}
          {selectedMetric === "symptoms" && (
            <div className="space-y-6">
              <h3 className="text-xl font-semibold text-gray-800">Symptoms Timeline</h3>
              {analytics.symptoms.length === 0 ? (
                <div className="text-center py-12">
                  <div className="text-gray-400 mb-4">
                    <svg className="w-16 h-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                  </div>
                  <p className="text-gray-500">No symptoms logged for the selected timeframe.</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {analytics.symptoms.slice(0, 10).map((symptom, index) => (
                    <div key={index} className="bg-white border border-gray-200 rounded-lg p-4">
                      <div className="flex justify-between items-start">
                        <div>
                          <h4 className="font-medium text-gray-800">{symptom.symptom}</h4>
                          {symptom.notes && (
                            <p className="text-sm text-gray-600 mt-1">{symptom.notes}</p>
                          )}
                        </div>
                        <div className="text-right">
                          <span className={`px-2 py-1 text-xs rounded-full ${
                            symptom.severity === 'severe' ? 'bg-red-100 text-red-700' :
                            symptom.severity === 'moderate' ? 'bg-yellow-100 text-yellow-700' :
                            'bg-green-100 text-green-700'
                          }`}>
                            {symptom.severity}
                          </span>
                          <p className="text-sm text-gray-500 mt-1">
                            {new Date(symptom.logged_at).toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Appointments */}
          {selectedMetric === "appointments" && (
            <div className="space-y-6">
              <h3 className="text-xl font-semibold text-gray-800">Appointments Overview</h3>
              {analytics.appointments.length === 0 ? (
                <div className="text-center py-12">
                  <div className="text-gray-400 mb-4">
                    <svg className="w-16 h-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <p className="text-gray-500">No appointments scheduled for the selected timeframe.</p>
                </div>
              ) : (
                <div className="grid md:grid-cols-2 gap-6">
                  {analytics.appointments.map((appointment, index) => (
                    <div key={index} className="bg-white border border-gray-200 rounded-lg p-4">
                      <div className="flex justify-between items-start mb-3">
                        <h4 className="font-medium text-gray-800">{appointment.type}</h4>
                        <span className={`px-2 py-1 text-xs rounded-full ${
                          appointment.status === 'completed' ? 'bg-green-100 text-green-700' :
                          appointment.status === 'scheduled' ? 'bg-blue-100 text-blue-700' :
                          'bg-gray-100 text-gray-700'
                        }`}>
                          {appointment.status}
                        </span>
                      </div>
                      <div className="text-sm text-gray-600">
                        <p>📅 {new Date(appointment.appointment_date).toLocaleDateString()}</p>
                        {appointment.provider_name && (
                          <p>👨‍⚕️ {appointment.provider_name}</p>
                        )}
                        {appointment.location && (
                          <p>📍 {appointment.location}</p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Trends */}
          {selectedMetric === "trends" && (
            <div className="space-y-6">
              <h3 className="text-xl font-semibold text-gray-800">Health Trends</h3>
              <div className="text-center py-12">
                <div className="text-gray-400 mb-4">
                  <svg className="w-16 h-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2-2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                </div>
                <p className="text-gray-500 mb-4">Advanced trend analysis coming soon!</p>
                <p className="text-sm text-gray-400">
                  This will include charts showing your health metrics over time, 
                  risk factor analysis, and predictive insights.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}