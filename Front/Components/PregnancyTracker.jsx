import { useState, useEffect } from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../src/contexts/AuthContext";
import { supabase } from "../src/lib/supabase";

export default function PregnancyTracker() {
  const { user, loading: authLoading } = useAuth();
  const [pregnancyData, setPregnancyData] = useState(null);
  const [currentWeek, setCurrentWeek] = useState(0);
  const [loading, setLoading] = useState(true);
  const [symptoms, setSymptoms] = useState([]);
  const [newSymptom, setNewSymptom] = useState("");
  const [appointments, setAppointments] = useState([]);

  if (authLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-purple-500"></div>
      </div>
    );
  }

  if (!user) return <Navigate to="/signin" replace />;

  useEffect(() => {
    fetchPregnancyData();
  }, [user]);

  const fetchPregnancyData = async () => {
    try {
      // 🔄 SIMULATED DATA - Replace with real database integration later
      console.log('📊 Using simulated pregnancy tracking data');
      
      // Simulate pregnancy record
      const mockPregnancyRecord = {
        id: 'mock-pregnancy-1',
        user_id: user.id,
        last_menstrual_period: '2024-01-01',
        due_date: '2024-10-08',
        is_active: true,
        pregnancy_type: 'singleton',
        created_at: '2024-01-15T00:00:00Z'
      };

      setPregnancyData(mockPregnancyRecord);
      const weeks = calculateWeeks(mockPregnancyRecord.last_menstrual_period);
      setCurrentWeek(weeks);

      // Simulate symptoms data
      const mockSymptoms = [
        { id: 1, symptom: 'Morning sickness', severity: 'moderate', logged_at: '2024-01-20T08:00:00Z' },
        { id: 2, symptom: 'Fatigue', severity: 'mild', logged_at: '2024-01-19T14:00:00Z' },
        { id: 3, symptom: 'Back pain', severity: 'mild', logged_at: '2024-01-18T16:00:00Z' }
      ];
      setSymptoms(mockSymptoms);

      // Simulate appointments data
      const mockAppointments = [
        { 
          id: 1, 
          type: 'Regular Checkup', 
          appointment_date: '2024-02-15T10:00:00Z',
          provider_name: 'Dr. Smith',
          status: 'scheduled'
        },
        { 
          id: 2, 
          type: 'Ultrasound', 
          appointment_date: '2024-03-01T14:00:00Z',
          provider_name: 'Dr. Johnson',
          status: 'scheduled'
        }
      ];
      setAppointments(mockAppointments);

    } catch (err) {
      console.error('Error fetching pregnancy data:', err);
    } finally {
      setLoading(false);
    }
  };

  const calculateWeeks = (lmpDate) => {
    const lmp = new Date(lmpDate);
    const today = new Date();
    const diffTime = Math.abs(today - lmp);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return Math.floor(diffDays / 7);
  };

  const addSymptom = async () => {
    if (!newSymptom.trim()) return;

    try {
      // 🔄 SIMULATED - Replace with real database integration later
      console.log('📊 Simulating symptom addition:', newSymptom);
      
      const mockSymptom = {
        id: Date.now(),
        symptom: newSymptom,
        severity: 'mild',
        logged_at: new Date().toISOString()
      };

      setSymptoms([mockSymptom, ...symptoms]);
      setNewSymptom("");
    } catch (err) {
      console.error('Error adding symptom:', err);
    }
  };

  const weeklyMilestones = {
    4: "Your baby is the size of a poppy seed",
    8: "Your baby is the size of a raspberry", 
    12: "Your baby is the size of a lime",
    16: "Your baby is the size of an avocado",
    20: "Your baby is the size of a banana",
    24: "Your baby is the size of an ear of corn",
    28: "Your baby is the size of an eggplant",
    32: "Your baby is the size of a coconut",
    36: "Your baby is the size of a papaya",
    40: "Your baby is full term!"
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-purple-500"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-pink-50 py-8">
      <div className="max-w-6xl mx-auto p-6">
        <div className="bg-white shadow-xl rounded-2xl overflow-hidden border border-gray-100">
          {/* Header */}
          <div className="bg-gradient-to-r from-purple-500 to-pink-600 px-6 py-8 text-center">
            <div className="flex items-center justify-center mb-4">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
                <span className="text-3xl">📊</span>
              </div>
            </div>
            <h2 className="text-3xl font-bold text-white mb-2">
              Pregnancy Journey Tracker
            </h2>
            <p className="text-purple-100">
              Monitor your pregnancy progress week by week with personalized insights
            </p>
          </div>

          <div className="p-8">
          {!pregnancyData ? (
            <div className="text-center py-12">
              <div className="mb-6">
                <svg className="w-20 h-20 text-purple-300 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Start Your Pregnancy Journey</h3>
              <p className="text-gray-600 mb-6">
                Let's set up your pregnancy tracker to monitor your progress week by week.
              </p>
              <button className="bg-purple-600 text-white px-6 py-3 rounded-lg hover:bg-purple-700 transition-colors">
                Set Up Pregnancy Tracker
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Current Week Info */}
              <div className="lg:col-span-2">
                <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-6 mb-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-2xl font-bold text-purple-800">Week {currentWeek}</h3>
                    <div className="text-right">
                      <p className="text-sm text-purple-600">Due Date</p>
                      <p className="font-semibold text-purple-800">
                        {new Date(pregnancyData.due_date).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                  
                  <div className="mb-4">
                    <div className="w-full bg-purple-200 rounded-full h-3">
                      <div 
                        className="bg-gradient-to-r from-purple-500 to-pink-500 h-3 rounded-full transition-all duration-500"
                        style={{ width: `${Math.min((currentWeek / 40) * 100, 100)}%` }}
                      ></div>
                    </div>
                    <p className="text-sm text-purple-600 mt-2">
                      {40 - currentWeek} weeks remaining
                    </p>
                  </div>

                  {weeklyMilestones[currentWeek] && (
                    <div className="bg-white rounded-lg p-4 border border-purple-200">
                      <h4 className="font-semibold text-purple-800 mb-2">This Week's Milestone</h4>
                      <p className="text-gray-700">{weeklyMilestones[currentWeek]}</p>
                    </div>
                  )}
                </div>

                {/* Symptoms Tracker */}
                <div className="bg-white border border-gray-200 rounded-xl p-6">
                  <h4 className="text-lg font-semibold text-gray-800 mb-4">Symptom Tracker</h4>
                  
                  <div className="flex gap-2 mb-4">
                    <input
                      type="text"
                      value={newSymptom}
                      onChange={(e) => setNewSymptom(e.target.value)}
                      placeholder="Log a symptom..."
                      className="flex-1 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
                      onKeyPress={(e) => e.key === 'Enter' && addSymptom()}
                    />
                    <button
                      onClick={addSymptom}
                      className="bg-purple-600 text-white px-4 py-3 rounded-lg hover:bg-purple-700 transition-colors"
                    >
                      Add
                    </button>
                  </div>

                  <div className="space-y-2 max-h-64 overflow-y-auto">
                    {symptoms.map((symptom) => (
                      <div key={symptom.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <span className="text-gray-800">{symptom.symptom}</span>
                        <span className="text-sm text-gray-500">
                          {new Date(symptom.logged_at).toLocaleDateString()}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Sidebar */}
              <div className="space-y-6">
                {/* Upcoming Appointments */}
                <div className="bg-white border border-gray-200 rounded-xl p-6">
                  <h4 className="text-lg font-semibold text-gray-800 mb-4">Upcoming Appointments</h4>
                  {appointments.length === 0 ? (
                    <p className="text-gray-500 text-sm">No upcoming appointments</p>
                  ) : (
                    <div className="space-y-3">
                      {appointments.map((apt) => (
                        <div key={apt.id} className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                          <p className="font-medium text-blue-800">{apt.type}</p>
                          <p className="text-sm text-blue-600">
                            {new Date(apt.appointment_date).toLocaleDateString()}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Quick Actions */}
                <div className="bg-white border border-gray-200 rounded-xl p-6">
                  <h4 className="text-lg font-semibold text-gray-800 mb-4">Quick Actions</h4>
                  <div className="space-y-3">
                    <button className="w-full text-left p-3 bg-green-50 rounded-lg border border-green-200 hover:bg-green-100 transition-colors">
                      <span className="font-medium text-green-800">Log Weight</span>
                    </button>
                    <button className="w-full text-left p-3 bg-blue-50 rounded-lg border border-blue-200 hover:bg-blue-100 transition-colors">
                      <span className="font-medium text-blue-800">Schedule Appointment</span>
                    </button>
                    <button className="w-full text-left p-3 bg-purple-50 rounded-lg border border-purple-200 hover:bg-purple-100 transition-colors">
                      <span className="font-medium text-purple-800">View Baby Development</span>
                    </button>
                  </div>
                </div>

                {/* Emergency Contacts */}
                <div className="bg-red-50 border border-red-200 rounded-xl p-6">
                  <h4 className="text-lg font-semibold text-red-800 mb-4">Emergency Contacts</h4>
                  <div className="space-y-2">
                    <p className="text-sm text-red-700">
                      <strong>Doctor:</strong> Call if severe symptoms
                    </p>
                    <p className="text-sm text-red-700">
                      <strong>Hospital:</strong> For emergencies
                    </p>
                    <button className="w-full bg-red-600 text-white py-2 rounded-lg hover:bg-red-700 transition-colors">
                      Emergency Guide
                    </button>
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