// 🔄 DEMO DATA SERVICE
// This file contains simulated data for all new features
// Replace with real API calls when database integration is ready

export const demoData = {
  // Pregnancy tracking data
  pregnancyTracking: {
    id: 'demo-pregnancy-1',
    user_id: 'demo-user',
    last_menstrual_period: '2024-01-01',
    due_date: '2024-10-08',
    is_active: true,
    pregnancy_type: 'singleton',
    healthcare_provider: 'Dr. Sarah Johnson',
    notes: 'Everything progressing normally',
    created_at: '2024-01-15T00:00:00Z'
  },

  // Pregnancy symptoms
  pregnancySymptoms: [
    { id: 1, symptom: 'Morning sickness', severity: 'moderate', logged_at: '2024-01-20T08:00:00Z', notes: 'Worse in the morning' },
    { id: 2, symptom: 'Fatigue', severity: 'mild', logged_at: '2024-01-19T14:00:00Z', notes: 'Need more rest' },
    { id: 3, symptom: 'Back pain', severity: 'mild', logged_at: '2024-01-18T16:00:00Z', notes: 'Lower back discomfort' },
    { id: 4, symptom: 'Breast tenderness', severity: 'moderate', logged_at: '2024-01-17T10:00:00Z', notes: 'Very sensitive' },
    { id: 5, symptom: 'Headache', severity: 'mild', logged_at: '2024-01-16T12:00:00Z', notes: 'Tension headache' }
  ],

  // Appointments
  appointments: [
    { 
      id: 1, 
      type: 'Regular Checkup', 
      appointment_date: '2024-02-15T10:00:00Z',
      provider_name: 'Dr. Sarah Johnson',
      location: 'Women\'s Health Center',
      status: 'scheduled',
      notes: 'Routine prenatal visit'
    },
    { 
      id: 2, 
      type: 'Ultrasound', 
      appointment_date: '2024-03-01T14:00:00Z',
      provider_name: 'Dr. Michael Chen',
      location: 'Imaging Center',
      status: 'scheduled',
      notes: 'Anatomy scan'
    },
    { 
      id: 3, 
      type: 'Blood Work', 
      appointment_date: '2024-01-25T09:00:00Z',
      provider_name: 'Lab Technician',
      location: 'Medical Lab',
      status: 'completed',
      notes: 'Glucose screening'
    }
  ],

  // Health measurements
  healthMeasurements: [
    { 
      id: 1, 
      measurement_type: 'blood_pressure',
      value: { systolic: 120, diastolic: 80 },
      unit: 'mmHg',
      measured_at: '2024-01-20T10:00:00Z',
      notes: 'Normal reading'
    },
    { 
      id: 2, 
      measurement_type: 'weight',
      value: { weight: 145 },
      unit: 'lbs',
      measured_at: '2024-01-20T10:00:00Z',
      notes: 'Healthy weight gain'
    },
    { 
      id: 3, 
      measurement_type: 'heart_rate',
      value: { bpm: 72 },
      unit: 'bpm',
      measured_at: '2024-01-20T10:00:00Z',
      notes: 'Resting heart rate'
    }
  ],

  // Community groups
  communityGroups: [
    { id: 1, name: "First Trimester", description: "Support for weeks 1-12", member_count: 1247, color: "green", user_joined: false },
    { id: 2, name: "Second Trimester", description: "Weeks 13-27 journey", member_count: 892, color: "purple", user_joined: true },
    { id: 3, name: "Third Trimester", description: "Final stretch support", member_count: 756, color: "blue", user_joined: false },
    { id: 4, name: "New Moms", description: "Postpartum support", member_count: 2103, color: "pink", user_joined: false },
    { id: 5, name: "Breastfeeding Support", description: "Tips and encouragement", member_count: 1456, color: "orange", user_joined: false },
    { id: 6, name: "Working Moms", description: "Balancing career and family", member_count: 834, color: "indigo", user_joined: false }
  ],

  // Community posts
  communityPosts: [
    {
      id: 1,
      user_id: "demo-user-1",
      content: "Just had my 20-week ultrasound and found out we're having a girl! So excited! Any tips for preparing for a daughter? 💕",
      created_at: "2024-01-15T10:30:00Z",
      likes_count: 24,
      comments_count: 8,
      post_type: "text",
      profiles: { full_name: "Sarah M.", avatar_url: null },
      community_groups: { name: "Second Trimester", color: "purple" }
    },
    {
      id: 2,
      user_id: "demo-user-2", 
      content: "Struggling with morning sickness at 8 weeks. What helped you get through it? I can barely keep anything down 😔",
      created_at: "2024-01-15T08:15:00Z",
      likes_count: 15,
      comments_count: 12,
      post_type: "text",
      profiles: { full_name: "Emma K.", avatar_url: null },
      community_groups: { name: "First Trimester", color: "green" }
    },
    {
      id: 3,
      user_id: "demo-user-3",
      content: "Baby is 3 months old now and I'm finally feeling like myself again! To all the new moms out there - it gets easier, I promise! 💪",
      created_at: "2024-01-14T16:45:00Z",
      likes_count: 31,
      comments_count: 5,
      post_type: "text",
      profiles: { full_name: "Dr. Lisa Chen", avatar_url: null },
      community_groups: { name: "New Moms", color: "pink" }
    }
  ],

  // Emergency contacts
  emergencyContacts: [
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
  ],

  // Health articles (sample data already in HealthLibrary component)
  healthArticles: {
    pregnancy: [
      {
        id: 1,
        title: "First Trimester: What to Expect",
        summary: "Learn about the changes in your body and baby's development during the first 12 weeks.",
        readTime: "5 min read",
        category: "pregnancy",
        featured: true
      },
      {
        id: 2,
        title: "Prenatal Vitamins: A Complete Guide",
        summary: "Everything you need to know about prenatal vitamins and their importance.",
        readTime: "4 min read",
        category: "pregnancy"
      }
    ],
    nutrition: [
      {
        id: 3,
        title: "Pregnancy Nutrition: Eating for Two",
        summary: "Essential nutrition guidelines for a healthy pregnancy.",
        readTime: "6 min read",
        category: "nutrition",
        featured: true
      }
    ]
  },

  // Baby milestones
  babyMilestones: {
    4: { title: "The Beginning", description: "Your baby is just beginning to develop", size: "Poppy seed" },
    8: { title: "Major Development", description: "All major organs are beginning to form", size: "Raspberry" },
    12: { title: "End of First Trimester", description: "Your baby is now fully formed", size: "Lime" },
    16: { title: "Growing Strong", description: "Your baby is getting bigger and stronger", size: "Avocado" },
    20: { title: "Halfway Point", description: "You are halfway through your pregnancy!", size: "Banana" },
    24: { title: "Viability Milestone", description: "Your baby could survive outside the womb with medical help", size: "Ear of corn" },
    28: { title: "Third Trimester Begins", description: "Welcome to the third trimester!", size: "Eggplant" },
    32: { title: "Getting Ready", description: "Your baby is preparing for life outside", size: "Coconut" },
    36: { title: "Almost Ready", description: "Your baby is considered full-term soon", size: "Papaya" },
    40: { title: "Full Term", description: "Your baby is ready to be born!", size: "Watermelon" }
  }
};

// Helper functions for demo data
export const demoHelpers = {
  // Add a new symptom to the demo data
  addSymptom: (symptom, severity = 'mild') => {
    const newSymptom = {
      id: Date.now(),
      symptom,
      severity,
      logged_at: new Date().toISOString(),
      notes: ''
    };
    demoData.pregnancySymptoms.unshift(newSymptom);
    return newSymptom;
  },

  // Add a new community post
  addCommunityPost: (content, groupId = null, userName = 'You') => {
    const newPost = {
      id: Date.now(),
      user_id: 'current-user',
      content,
      created_at: new Date().toISOString(),
      likes_count: 0,
      comments_count: 0,
      post_type: 'text',
      profiles: { full_name: userName, avatar_url: null },
      community_groups: groupId ? demoData.communityGroups.find(g => g.id === groupId) : null
    };
    demoData.communityPosts.unshift(newPost);
    return newPost;
  },

  // Add emergency contact
  addEmergencyContact: (contact) => {
    const newContact = {
      id: Date.now(),
      ...contact,
      is_primary: false
    };
    demoData.emergencyContacts.push(newContact);
    return newContact;
  },

  // Calculate pregnancy week from LMP
  calculateWeeks: (lmpDate) => {
    const lmp = new Date(lmpDate);
    const today = new Date();
    const diffTime = Math.abs(today - lmp);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return Math.floor(diffDays / 7);
  },

  // Get milestone for current week
  getMilestone: (week) => {
    return demoData.babyMilestones[week] || null;
  }
};

export default demoData;