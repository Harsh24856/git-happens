import { useState, useEffect } from "react";
import { useAuth } from "../src/contexts/AuthContext";
import { supabase } from "../src/lib/supabase";

export default function EmergencyResources() {
  const { user } = useAuth();
  const [emergencyContacts, setEmergencyContacts] = useState([]);
  const [userLocation, setUserLocation] = useState(null);
  const [showAddContact, setShowAddContact] = useState(false);
  const [newContact, setNewContact] = useState({
    name: "",
    relationship: "",
    phone: "",
    email: ""
  });

  useEffect(() => {
    if (user) {
      fetchEmergencyContacts();
    }
    getUserLocation();
  }, [user]);

  const fetchEmergencyContacts = async () => {
    try {
      // 🔄 SIMULATED DATA - Replace with real database integration later
      console.log('📊 Using simulated emergency contacts data');
      
      const mockContacts = [
        {
          id: 1,
          name: 'John Doe',
          relationship: 'Spouse',
          phone: '(555) 123-4567',
          email: 'john@example.com',
          is_primary: true
        },
        {
          id: 2,
          name: 'Jane Smith',
          relationship: 'Mother',
          phone: '(555) 987-6543',
          email: 'jane@example.com',
          is_primary: false
        }
      ];
      
      setEmergencyContacts(mockContacts);
    } catch (err) {
      console.error('Error fetching emergency contacts:', err);
    }
  };

  const getUserLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude
          });
        },
        (error) => {
          console.log('Location access denied or unavailable');
        }
      );
    }
  };

  const addEmergencyContact = async () => {
    if (!newContact.name || !newContact.phone) return;

    try {
      // 🔄 SIMULATED - Replace with real database integration later
      console.log('📊 Simulating emergency contact addition:', newContact);
      
      const mockContact = {
        id: Date.now(),
        ...newContact,
        is_primary: false
      };

      setEmergencyContacts([...emergencyContacts, mockContact]);
      setNewContact({ name: "", relationship: "", phone: "", email: "" });
      setShowAddContact(false);
    } catch (err) {
      console.error('Error adding emergency contact:', err);
    }
  };

  const callEmergency = (number) => {
    window.location.href = `tel:${number}`;
  };

  const warningSignsData = [
    {
      category: "Immediate Emergency (Call 911)",
      color: "red",
      signs: [
        "Severe bleeding (soaking a pad in an hour)",
        "Severe headache with vision changes",
        "Chest pain or difficulty breathing",
        "Severe abdominal pain",
        "Signs of stroke (face drooping, arm weakness, speech difficulty)",
        "Seizures",
        "Loss of consciousness",
        "Severe allergic reaction"
      ]
    },
    {
      category: "Call Doctor Immediately",
      color: "orange",
      signs: [
        "Persistent vomiting (can't keep fluids down)",
        "High fever (over 101°F/38.3°C)",
        "Severe pelvic pain",
        "Decreased fetal movement (after 28 weeks)",
        "Leaking fluid from vagina",
        "Regular contractions before 37 weeks",
        "Severe swelling of face, hands, or feet",
        "Persistent severe headaches"
      ]
    },
    {
      category: "Contact Healthcare Provider",
      color: "yellow",
      signs: [
        "Unusual vaginal discharge",
        "Burning during urination",
        "Persistent nausea affecting daily activities",
        "Unusual fatigue or weakness",
        "Mood changes or depression",
        "Concerns about baby's movement",
        "Questions about medications",
        "Any other concerning symptoms"
      ]
    }
  ];

  const emergencyNumbers = [
    { name: "Emergency Services", number: "911", description: "Life-threatening emergencies" },
    { name: "Poison Control", number: "1-800-222-1222", description: "Poisoning emergencies" },
    { name: "Crisis Text Line", number: "Text HOME to 741741", description: "Mental health crisis support" },
    { name: "Postpartum Support International", number: "1-944-4773", description: "Postpartum depression help" }
  ];

  const nearbyHospitals = [
    { name: "General Hospital", address: "123 Main St", phone: "(555) 123-4567", distance: "2.3 miles" },
    { name: "Women's Medical Center", address: "456 Oak Ave", phone: "(555) 234-5678", distance: "3.1 miles" },
    { name: "City Medical Center", address: "789 Pine St", phone: "(555) 345-6789", distance: "4.2 miles" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 via-white to-orange-50 py-8">
      <div className="max-w-6xl mx-auto p-6">
        <div className="bg-white shadow-xl rounded-2xl overflow-hidden border border-gray-100">
          {/* Header */}
          <div className="bg-gradient-to-r from-red-500 to-orange-600 px-6 py-8 text-center">
            <div className="flex items-center justify-center mb-4">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
                <span className="text-3xl">🚨</span>
              </div>
            </div>
            <h2 className="text-3xl font-bold text-white mb-2">
              Emergency Resources
            </h2>
            <p className="text-red-100">
              Critical information and contacts for pregnancy and postpartum emergencies
            </p>
          </div>

          <div className="p-8">
          {/* Quick Emergency Actions */}
          <div className="bg-red-50 border border-red-200 rounded-xl p-6 mb-8">
            <h3 className="text-lg font-semibold text-red-800 mb-4 flex items-center gap-2">
              <span>⚡</span>
              Quick Emergency Actions
            </h3>
            <div className="grid md:grid-cols-2 gap-4">
              <button
                onClick={() => callEmergency('911')}
                className="bg-red-600 text-white p-4 rounded-lg hover:bg-red-700 transition-colors text-left"
              >
                <div className="text-xl font-bold">Call 911</div>
                <div className="text-sm opacity-90">Life-threatening emergency</div>
              </button>
              <button
                onClick={() => callEmergency('1-800-222-1222')}
                className="bg-orange-600 text-white p-4 rounded-lg hover:bg-orange-700 transition-colors text-left"
              >
                <div className="text-xl font-bold">Poison Control</div>
                <div className="text-sm opacity-90">1-800-222-1222</div>
              </button>
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Warning Signs */}
            <div>
              <h3 className="text-xl font-semibold text-gray-800 mb-6">When to Seek Help</h3>
              <div className="space-y-6">
                {warningSignsData.map((category, index) => (
                  <div key={index} className={`border border-${category.color}-200 rounded-xl p-4 bg-${category.color}-50`}>
                    <h4 className={`font-semibold text-${category.color}-800 mb-3`}>
                      {category.category}
                    </h4>
                    <ul className="space-y-2">
                      {category.signs.map((sign, signIndex) => (
                        <li key={signIndex} className={`text-sm text-${category.color}-700 flex items-start gap-2`}>
                          <span className="text-xs mt-1">•</span>
                          <span>{sign}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* Emergency Contacts & Resources */}
            <div className="space-y-6">
              {/* Emergency Numbers */}
              <div>
                <h3 className="text-xl font-semibold text-gray-800 mb-4">Emergency Numbers</h3>
                <div className="space-y-3">
                  {emergencyNumbers.map((contact, index) => (
                    <div key={index} className="bg-gray-50 border border-gray-200 rounded-lg p-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="font-semibold text-gray-800">{contact.name}</h4>
                          <p className="text-sm text-gray-600">{contact.description}</p>
                        </div>
                        <button
                          onClick={() => callEmergency(contact.number)}
                          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors text-sm"
                        >
                          Call
                        </button>
                      </div>
                      <p className="text-lg font-mono text-blue-600 mt-2">{contact.number}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Personal Emergency Contacts */}
              {user && (
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-xl font-semibold text-gray-800">Your Emergency Contacts</h3>
                    <button
                      onClick={() => setShowAddContact(true)}
                      className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors text-sm"
                    >
                      Add Contact
                    </button>
                  </div>

                  {showAddContact && (
                    <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 mb-4">
                      <h4 className="font-semibold text-gray-800 mb-3">Add Emergency Contact</h4>
                      <div className="grid grid-cols-2 gap-3 mb-3">
                        <input
                          type="text"
                          placeholder="Name"
                          value={newContact.name}
                          onChange={(e) => setNewContact({...newContact, name: e.target.value})}
                          className="p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                        />
                        <input
                          type="text"
                          placeholder="Relationship"
                          value={newContact.relationship}
                          onChange={(e) => setNewContact({...newContact, relationship: e.target.value})}
                          className="p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                        />
                        <input
                          type="tel"
                          placeholder="Phone"
                          value={newContact.phone}
                          onChange={(e) => setNewContact({...newContact, phone: e.target.value})}
                          className="p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                        />
                        <input
                          type="email"
                          placeholder="Email (optional)"
                          value={newContact.email}
                          onChange={(e) => setNewContact({...newContact, email: e.target.value})}
                          className="p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                        />
                      </div>
                      <div className="flex gap-2">
                        <button
                          onClick={addEmergencyContact}
                          className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors text-sm"
                        >
                          Save
                        </button>
                        <button
                          onClick={() => setShowAddContact(false)}
                          className="bg-gray-400 text-white px-4 py-2 rounded-lg hover:bg-gray-500 transition-colors text-sm"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  )}

                  <div className="space-y-3">
                    {emergencyContacts.length === 0 ? (
                      <p className="text-gray-500 text-sm">No emergency contacts added yet.</p>
                    ) : (
                      emergencyContacts.map((contact) => (
                        <div key={contact.id} className="bg-white border border-gray-200 rounded-lg p-4">
                          <div className="flex items-center justify-between">
                            <div>
                              <h4 className="font-semibold text-gray-800">
                                {contact.name}
                                {contact.is_primary && (
                                  <span className="ml-2 px-2 py-1 text-xs bg-blue-100 text-blue-700 rounded-full">
                                    Primary
                                  </span>
                                )}
                              </h4>
                              <p className="text-sm text-gray-600">{contact.relationship}</p>
                            </div>
                            <button
                              onClick={() => callEmergency(contact.phone)}
                              className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors text-sm"
                            >
                              Call
                            </button>
                          </div>
                          <p className="text-lg font-mono text-blue-600 mt-2">{contact.phone}</p>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}

              {/* Nearby Hospitals */}
              <div>
                <h3 className="text-xl font-semibold text-gray-800 mb-4">Nearby Hospitals</h3>
                <div className="space-y-3">
                  {nearbyHospitals.map((hospital, index) => (
                    <div key={index} className="bg-white border border-gray-200 rounded-lg p-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="font-semibold text-gray-800">{hospital.name}</h4>
                          <p className="text-sm text-gray-600">{hospital.address}</p>
                          <p className="text-sm text-blue-600">{hospital.distance}</p>
                        </div>
                        <div className="flex flex-col gap-2">
                          <button
                            onClick={() => callEmergency(hospital.phone)}
                            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors text-sm"
                          >
                            Call
                          </button>
                          <button className="bg-gray-600 text-white px-4 py-2 rounded-lg hover:bg-gray-700 transition-colors text-sm">
                            Directions
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Important Notes */}
          <div className="mt-8 bg-blue-50 border border-blue-200 rounded-xl p-6">
            <h3 className="text-lg font-semibold text-blue-800 mb-4">Important Reminders</h3>
            <div className="grid md:grid-cols-2 gap-4 text-sm text-blue-700">
              <div>
                <h4 className="font-semibold mb-2">During Emergency:</h4>
                <ul className="space-y-1">
                  <li>• Stay calm and call for help immediately</li>
                  <li>• Have your medical information ready</li>
                  <li>• Bring your prenatal records if possible</li>
                  <li>• Contact your healthcare provider</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Be Prepared:</h4>
                <ul className="space-y-1">
                  <li>• Keep emergency contacts updated</li>
                  <li>• Know the route to your hospital</li>
                  <li>• Have a hospital bag ready (after 32 weeks)</li>
                  <li>• Trust your instincts - you know your body</li>
                </ul>
              </div>
            </div>
          </div>
          </div>
        </div>
      </div>
    </div>
  );
}