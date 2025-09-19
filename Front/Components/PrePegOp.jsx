import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../src/contexts/AuthContext";
import apiService from "../src/utils/api";

export default function PrePegOp() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [payload, setPayload] = useState(null);
  const [aiTips, setAiTips] = useState([]);
  const [showReferralModal, setShowReferralModal] = useState(false);
  const [referralData, setReferralData] = useState({
    hospitalType: '',
    urgencyLevel: '',
    notes: '',
    contactPreference: 'phone'
  });

  useEffect(() => {
    try {
      const stored = localStorage.getItem("lastPredictionResponse");
      if (stored) {
        const data = JSON.parse(stored);
        setPayload(data);
        generateAITips(data);
      }
    } catch (e) {
      console.warn("Failed reading lastPredictionResponse from localStorage", e);
    }
  }, []);

  const generateAITips = (predictionData) => {
    const { prediction, record } = predictionData;
    const probabilities = prediction?.probabilities?.[0] || {};
    const tips = [];

    // Generate tips based on high-risk conditions
    if (probabilities.flag_13 > 0.7) { // Anaemia
      tips.push({
        icon: "🩸",
        title: "Iron Deficiency Management",
        description: "Your assessment indicates potential anaemia. Include iron-rich foods like spinach, lentils, and jaggery in your daily diet.",
        priority: "high",
        category: "nutrition"
      });
    }

    if (probabilities.flag_7 > 0.6) { // Postpartum depression risk
      tips.push({
        icon: "🧠",
        title: "Mental Health Support",
        description: "Consider joining support groups and maintain regular communication with family. Don't hesitate to seek professional help if needed.",
        priority: "high",
        category: "mental-health"
      });
    }

    if (probabilities.flag_2 > 0.5) { // Obstructed labour risk
      tips.push({
        icon: "🏥",
        title: "Delivery Preparation",
        description: "Plan for hospital delivery with skilled birth attendant. Discuss delivery options with your healthcare provider early.",
        priority: "high",
        category: "delivery"
      });
    }

    if (probabilities.flag_5 > 0.5) { // IUGR risk
      tips.push({
        icon: "👶",
        title: "Fetal Growth Monitoring",
        description: "Regular prenatal checkups are crucial. Monitor baby's movements and attend all scheduled ultrasound appointments.",
        priority: "medium",
        category: "monitoring"
      });
    }

    // General tips based on age and pregnancy history
    if (record?.age > 35) {
      tips.push({
        icon: "⚕️",
        title: "Advanced Maternal Age Care",
        description: "Additional monitoring may be needed. Ensure regular blood pressure and glucose monitoring throughout pregnancy.",
        priority: "medium",
        category: "monitoring"
      });
    }

    if (record?.past_pregnancy_count > 3) {
      tips.push({
        icon: "🤱",
        title: "Grand Multiparity Care",
        description: "With multiple previous pregnancies, ensure adequate rest and nutrition. Monitor for signs of uterine complications.",
        priority: "medium",
        category: "care"
      });
    }

    // Always include general wellness tips
    tips.push({
      icon: "🥗",
      title: "Nutritional Wellness",
      description: "Maintain a balanced diet with adequate protein, calcium, and folic acid. Stay hydrated and avoid processed foods.",
      priority: "low",
      category: "nutrition"
    });

    tips.push({
      icon: "🚶‍♀️",
      title: "Physical Activity",
      description: "Engage in light exercise like walking for 30 minutes daily. Avoid heavy lifting and strenuous activities.",
      priority: "low",
      category: "exercise"
    });

    setAiTips(tips);
  };

  if (!payload) {
    return (
      <div className="max-w-3xl mx-auto p-6">
        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-xl font-semibold">Prediction result</h2>
          <p className="mt-4">No prediction available. Please submit data again.</p>
          <div className="mt-4">
            <button onClick={() => navigate("/pre-peg")} className="bg-orange-600 text-white px-4 py-2 rounded">
              Go Back
            </button>
          </div>
        </div>
      </div>
    );
  }

  // payload is the full backend response: { ok, id, created_at, record, prediction, prediction_file }
  const { prediction = null, record = null } = payload;
  const predictions = (prediction && prediction.predictions) || [];
  const probabilities = (prediction && prediction.probabilities) || [];
  const risk = (prediction && prediction.risk) || [];

  // Map flag keys to human-friendly illness names (without the "_flag" suffix)
  const FLAG_MAP = {
    flag_0: "Miscarriage",
    flag_1: "Stillbirth",
    flag_2: "Obstructed labour",
    flag_3: "Placenta previa",
    flag_4: "Placental abruption",
    flag_5: "IUGR",
    flag_6: "Eclampsia",
    flag_7: "Postpartum depression",
    flag_8: "Infection",
    flag_9: "Excessive bleeding",
    flag_10: "Multiple pregnancy complication",
    flag_11: "Preterm labour",
    flag_12: "C-section complication",
    flag_13: "Anaemia",
    flag_14: "Short inter-pregnancy interval",
  };

  const handleReferral = async () => {
    try {
      const referralPayload = {
        patient_id: record?.id,
        patient_name: record?.name,
        risk_score: risk[0],
        hospital_type: referralData.hospitalType,
        urgency_level: referralData.urgencyLevel,
        notes: referralData.notes,
        contact_preference: referralData.contactPreference,
        referred_by: user?.email
      };

      console.log('Submitting referral:', referralPayload);
      
      const response = await apiService.createReferral(referralPayload);
      
      if (response.success) {
        alert(`Referral submitted successfully! The ${referralData.hospitalType} will be contacted within ${referralData.urgencyLevel === 'urgent' ? '2 hours' : '24 hours'}.`);
        setShowReferralModal(false);
        
        // Reset form
        setReferralData({
          hospitalType: '',
          urgencyLevel: '',
          notes: '',
          contactPreference: 'phone'
        });
      } else {
        throw new Error('Failed to submit referral');
      }
    } catch (error) {
      console.error('Error submitting referral:', error);
      alert('Failed to submit referral. Please try again.');
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'red';
      case 'medium': return 'orange';
      case 'low': return 'green';
      default: return 'gray';
    }
  };

  const getCategoryIcon = (category) => {
    switch (category) {
      case 'nutrition': return '🥗';
      case 'mental-health': return '🧠';
      case 'delivery': return '🏥';
      case 'monitoring': return '📊';
      case 'care': return '🤱';
      case 'exercise': return '🚶‍♀️';
      default: return '💡';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50 py-8">
      <div className="max-w-6xl mx-auto p-6">
        <div className="grid lg:grid-cols-3 gap-6">
          
          {/* Main Results Column */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white/80 backdrop-blur-sm shadow-xl rounded-3xl p-8 border border-white/50">
              {/* Header */}
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-gradient-to-r from-pink-500 to-purple-600 rounded-2xl flex items-center justify-center mr-4">
                  <span className="text-white text-xl">📊</span>
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">Assessment Results</h2>
                  <p className="text-gray-600">Comprehensive risk analysis and recommendations</p>
                </div>
              </div>

              {record && (
                <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-4 mb-6 border border-blue-200">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-semibold text-gray-900">{record.name}</h3>
                      <p className="text-sm text-gray-600">Patient ID: {record.id}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-gray-600">Assessment Date</p>
                      <p className="font-medium">{new Date().toLocaleDateString()}</p>
                    </div>
                  </div>
                </div>
              )}

              {/* Risk Score */}
              <div className="bg-gradient-to-r from-red-50 to-orange-50 rounded-2xl p-6 mb-6 border border-red-200">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Overall Risk Score</h3>
                    <p className="text-sm text-gray-600">Comprehensive pregnancy risk assessment</p>
                  </div>
                  <div className="text-right">
                    <div className="text-4xl font-bold text-red-600 mb-1">
                      {risk.length ? Number(risk[0]).toFixed(3) : "—"}
                    </div>
                    <div className="text-sm text-red-600 font-medium">
                      {risk.length && risk[0] > 0.7 ? 'High Risk' : risk[0] > 0.4 ? 'Medium Risk' : 'Low Risk'}
                    </div>
                  </div>
                </div>
              </div>

              {/* Risk Factors */}
              <div className="bg-white rounded-2xl p-6 border border-gray-200 mb-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Risk Factor Analysis</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {probabilities.length && probabilities[0] ? (
                    Object.entries(probabilities[0])
                      .filter(([k]) => !k.startsWith("_"))
                      .sort(([,a], [,b]) => b - a) // Sort by probability descending
                      .slice(0, 8) // Show top 8 risks
                      .map(([k, v]) => {
                        const label = FLAG_MAP[k] ?? k;
                        const percentage = (v * 100).toFixed(1);
                        const isHighRisk = v > 0.6;
                        return (
                          <div key={k} className={`p-4 rounded-xl border-2 ${isHighRisk ? 'bg-red-50 border-red-200' : 'bg-gray-50 border-gray-200'}`}>
                            <div className="flex justify-between items-center">
                              <div className="text-sm font-medium text-gray-900">{label}</div>
                              <div className={`text-sm font-bold ${isHighRisk ? 'text-red-600' : 'text-gray-600'}`}>
                                {percentage}%
                              </div>
                            </div>
                            <div className="mt-2 w-full bg-gray-200 rounded-full h-2">
                              <div 
                                className={`h-2 rounded-full ${isHighRisk ? 'bg-red-500' : 'bg-blue-500'}`}
                                style={{ width: `${percentage}%` }}
                              ></div>
                            </div>
                          </div>
                        );
                      })
                  ) : (
                    <div className="col-span-2 text-center text-gray-500 py-8">
                      No risk analysis available
                    </div>
                  )}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap gap-3">
                <button
                  onClick={() => navigate("/pre-peg")}
                  className="px-6 py-3 bg-gray-600 text-white rounded-xl hover:bg-gray-700 transition-all duration-200 font-medium"
                >
                  ← Back to Assessment
                </button>
                <button
                  onClick={() => navigate("/gemini-summary")}
                  className="px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-all duration-200 font-medium"
                >
                  📄 Detailed Report
                </button>
                {/* Referral Button - Only show for NGO/Government workers */}
                {user && (user.role === 'ngo_worker' || user.role === 'government_worker' || user.role === 'field_worker') && (
                  <button
                    onClick={() => setShowReferralModal(true)}
                    className="px-6 py-3 bg-gradient-to-r from-orange-500 to-red-600 text-white rounded-xl hover:from-orange-600 hover:to-red-700 transition-all duration-200 font-medium shadow-lg"
                  >
                    🏥 Refer to Hospital
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* AI Tips Sidebar */}
          <div className="space-y-6">
            <div className="bg-white/80 backdrop-blur-sm shadow-xl rounded-3xl p-6 border border-white/50">
              <div className="flex items-center mb-4">
                <div className="w-10 h-10 bg-gradient-to-r from-green-500 to-blue-600 rounded-xl flex items-center justify-center mr-3">
                  <span className="text-white text-lg">🤖</span>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900">AI Health Tips</h3>
                  <p className="text-xs text-gray-600">Personalized recommendations</p>
                </div>
              </div>

              <div className="space-y-4 max-h-96 overflow-y-auto">
                {aiTips.map((tip, index) => (
                  <div key={index} className={`p-4 rounded-xl border-2 bg-${getPriorityColor(tip.priority)}-50 border-${getPriorityColor(tip.priority)}-200`}>
                    <div className="flex items-start gap-3">
                      <div className="text-2xl">{tip.icon}</div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="font-semibold text-gray-900 text-sm">{tip.title}</h4>
                          <span className={`px-2 py-1 text-xs font-medium rounded-full bg-${getPriorityColor(tip.priority)}-100 text-${getPriorityColor(tip.priority)}-700`}>
                            {tip.priority.toUpperCase()}
                          </span>
                        </div>
                        <p className="text-xs text-gray-700 leading-relaxed">{tip.description}</p>
                        <div className="mt-2 flex items-center">
                          <span className="text-xs text-gray-500 mr-2">{getCategoryIcon(tip.category)}</span>
                          <span className="text-xs text-gray-500 capitalize">{tip.category.replace('-', ' ')}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {aiTips.length === 0 && (
                <div className="text-center py-8">
                  <div className="text-4xl mb-2">💡</div>
                  <p className="text-sm text-gray-500">AI tips will appear here based on your assessment results</p>
                </div>
              )}
            </div>

            {/* Emergency Contacts */}
            <div className="bg-red-50 border-2 border-red-200 rounded-2xl p-6">
              <div className="flex items-center mb-4">
                <div className="w-10 h-10 bg-red-500 rounded-xl flex items-center justify-center mr-3">
                  <span className="text-white text-lg">🚨</span>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-red-800">Emergency Contacts</h3>
                  <p className="text-xs text-red-600">For urgent medical situations</p>
                </div>
              </div>
              <div className="space-y-3">
                <div className="bg-white rounded-lg p-3 border border-red-200">
                  <p className="text-sm font-medium text-red-800">Emergency Helpline</p>
                  <p className="text-lg font-bold text-red-600">108</p>
                </div>
                <div className="bg-white rounded-lg p-3 border border-red-200">
                  <p className="text-sm font-medium text-red-800">Maternal Health Helpline</p>
                  <p className="text-lg font-bold text-red-600">104</p>
                </div>
                <button className="w-full bg-red-600 text-white py-2 rounded-lg hover:bg-red-700 transition-colors text-sm font-medium">
                  Find Nearest Hospital
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Referral Modal */}
        {showReferralModal && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-3xl p-8 max-w-md w-full shadow-2xl border border-gray-200">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-gradient-to-r from-orange-500 to-red-600 rounded-2xl flex items-center justify-center mr-4">
                  <span className="text-white text-xl">🏥</span>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900">Hospital Referral</h3>
                  <p className="text-sm text-gray-600">Forward case to nearby facility</p>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-800 mb-2">
                    Hospital Type
                  </label>
                  <select
                    value={referralData.hospitalType}
                    onChange={(e) => setReferralData({...referralData, hospitalType: e.target.value})}
                    className="w-full p-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-orange-300"
                  >
                    <option value="">Select hospital type</option>
                    <option value="government">Government Hospital</option>
                    <option value="partner">Partner NGO Clinic</option>
                    <option value="private">Private Hospital</option>
                    <option value="community">Community Health Center</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-800 mb-2">
                    Urgency Level
                  </label>
                  <select
                    value={referralData.urgencyLevel}
                    onChange={(e) => setReferralData({...referralData, urgencyLevel: e.target.value})}
                    className="w-full p-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-orange-300"
                  >
                    <option value="">Select urgency</option>
                    <option value="urgent">Urgent (within 2 hours)</option>
                    <option value="priority">Priority (within 24 hours)</option>
                    <option value="routine">Routine (within 1 week)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-800 mb-2">
                    Contact Preference
                  </label>
                  <select
                    value={referralData.contactPreference}
                    onChange={(e) => setReferralData({...referralData, contactPreference: e.target.value})}
                    className="w-full p-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-orange-300"
                  >
                    <option value="phone">Phone Call</option>
                    <option value="sms">SMS</option>
                    <option value="whatsapp">WhatsApp</option>
                    <option value="email">Email</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-800 mb-2">
                    Additional Notes
                  </label>
                  <textarea
                    value={referralData.notes}
                    onChange={(e) => setReferralData({...referralData, notes: e.target.value})}
                    placeholder="Any specific concerns or observations..."
                    rows={3}
                    className="w-full p-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-orange-300 resize-none"
                  />
                </div>
              </div>

              <div className="flex gap-3 mt-6">
                <button
                  onClick={() => setShowReferralModal(false)}
                  className="flex-1 px-4 py-3 bg-gray-200 text-gray-800 rounded-xl hover:bg-gray-300 transition-colors font-medium"
                >
                  Cancel
                </button>
                <button
                  onClick={handleReferral}
                  disabled={!referralData.hospitalType || !referralData.urgencyLevel}
                  className="flex-1 px-4 py-3 bg-gradient-to-r from-orange-500 to-red-600 text-white rounded-xl hover:from-orange-600 hover:to-red-700 transition-all duration-200 font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Submit Referral
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
