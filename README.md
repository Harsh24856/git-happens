# Maatri Care - Comprehensive Maternal Health Platform

A complete end-to-end maternal health platform built with React frontend and Express backend, integrated with Supabase for authentication and data management. This platform covers the entire maternal journey from pre-conception through postpartum care.

## Project Structure

```
├── Front/                  # React frontend application
│   ├── Components/         # React components
│   │   ├── PregnancyTracker.jsx    # Weekly pregnancy tracking
│   │   ├── HealthLibrary.jsx       # Educational resources
│   │   ├── CommunityHub.jsx        # Community features
│   │   ├── EmergencyResources.jsx  # Emergency information
│   │   ├── HealthAnalytics.jsx     # Health insights dashboard
│   │   └── ...                     # Other components
│   ├── src/               # Source files (contexts, utils, etc.)
│   └── public/            # Static assets
├── back/                  # Backend services
│   ├── express/           # Express.js API server
│   ├── python/            # Python services
│   └── models/            # Data models
├── supabase/              # Supabase configuration and functions
│   ├── migrations/        # Database schema migrations
│   └── functions/         # Edge functions
├── docs/                  # Documentation files
├── tests/                 # Test files
└── scripts/               # Setup and deployment scripts
```

## Getting Started

### Frontend Development
```bash
cd Front
npm install
npm run dev
```

### Backend Development
```bash
cd back/express
npm install
npm start
```

### Supabase Setup
```bash
# Initialize Supabase
supabase init

# Start local development
supabase start

# Run migrations
supabase db reset

# Deploy functions
supabase functions deploy
```

## Complete Feature Set

### 🤰 **Pre-Conception & Pregnancy Planning**
- **Pre-Pregnancy Risk Assessment**: Comprehensive health evaluation with ML-powered risk analysis
- **Pregnancy Tracker**: Week-by-week pregnancy monitoring with milestones
- **Health Analytics**: Detailed insights and trends analysis
- **Appointment Scheduling**: Healthcare appointment management

### 📊 **Health Monitoring & Analytics**
- **Vital Signs Tracking**: Blood pressure, heart rate, temperature monitoring
- **Symptom Logging**: Track and analyze pregnancy symptoms
- **Health Measurements**: Weight, glucose, and other health metrics
- **Risk Assessment**: AI-powered risk prediction for 15+ complications
- **Progress Reports**: Shareable health summaries for healthcare providers

### 🤱 **Post-Delivery Support**
- **AI-Powered Advice**: Gemini API integration for personalized guidance
- **Recovery Tracking**: Post-delivery healing and recovery monitoring
- **Breastfeeding Support**: Specialized lactation guidance and tips
- **Mental Health Resources**: Postpartum depression and anxiety support
- **Stretch Mark Care**: Prevention and treatment advice

### 👥 **Community & Support**
- **Community Hub**: Connect with other mothers in similar stages
- **Support Groups**: Join groups by trimester, interests, or location
- **Expert Q&A**: Ask questions to verified healthcare professionals
- **Birth Stories**: Share and read inspiring birth experiences
- **Peer Support**: Like, comment, and share experiences

### 📚 **Educational Resources**
- **Health Library**: Comprehensive articles on pregnancy, childbirth, and postpartum
- **Exercise Guides**: Safe pregnancy workouts and fitness tips
- **Nutrition Information**: Meal plans and nutritional guidance
- **Baby Development**: Week-by-week fetal development information
- **Emergency Guidelines**: Critical warning signs and when to seek help

### 🚨 **Emergency & Safety**
- **Emergency Resources**: Quick access to emergency contacts and information
- **Warning Signs Guide**: When to call doctor vs. emergency services
- **Hospital Locator**: Nearby hospitals and healthcare facilities
- **Emergency Contacts**: Personal emergency contact management
- **Crisis Support**: Mental health crisis resources and hotlines

### 📱 **User Experience Features**
- **Personalized Dashboard**: Customized view based on pregnancy stage
- **Progress Tracking**: Visual progress indicators and milestones
- **Reminder System**: Appointment and medication reminders
- **Offline Support**: Critical information available offline
- **Multi-language Support**: Accessible in multiple languages

## Technical Architecture

### Frontend (React)
- **Modern React**: Hooks, Context API, and functional components
- **Responsive Design**: Mobile-first approach with Tailwind CSS
- **State Management**: Context providers for global state
- **Real-time Updates**: Live data synchronization with Supabase
- **Progressive Web App**: Offline capabilities and mobile optimization

### Backend (Supabase + Express)
- **Supabase**: Authentication, real-time database, and edge functions
- **Express.js**: Additional API endpoints and business logic
- **PostgreSQL**: Robust relational database with advanced features
- **Row Level Security**: Fine-grained access control
- **Real-time Subscriptions**: Live data updates across clients

### AI & ML Integration
- **Gemini API**: Advanced AI for personalized advice and support
- **ML Risk Assessment**: Predictive modeling for pregnancy complications
- **Natural Language Processing**: Intelligent symptom analysis
- **Recommendation Engine**: Personalized content and advice

### Security & Privacy
- **End-to-End Encryption**: Secure data transmission
- **HIPAA Compliance**: Healthcare data protection standards
- **Role-Based Access**: Different access levels for users and providers
- **Audit Logging**: Complete activity tracking for compliance

## API Endpoints

### Pre-Pregnancy Assessment
- `POST /functions/v1/pre-pregnancy` - Create new pre-pregnancy record with ML analysis
- `GET /functions/v1/pre-pregnancy` - Get user's pre-pregnancy records
- `GET /functions/v1/pre-pregnancy?id={id}` - Get specific record
- `PUT /functions/v1/pre-pregnancy?id={id}` - Update record
- `DELETE /functions/v1/pre-pregnancy?id={id}` - Delete record

### Pregnancy Tracking
- `POST /api/pregnancy-tracking` - Create pregnancy tracking record
- `GET /api/pregnancy-tracking` - Get active pregnancy tracking
- `PUT /api/pregnancy-tracking/{id}` - Update pregnancy tracking
- `POST /api/symptoms` - Log pregnancy symptom
- `GET /api/symptoms` - Get symptom history

### Maternal Health
- `POST /functions/v1/maternal-health` - Create health record
- `GET /functions/v1/maternal-health` - Get health records
- `GET /functions/v1/maternal-health/stats` - Get health statistics
- `POST /api/health-measurements` - Add health measurement
- `GET /api/health-measurements` - Get measurement history

### Post-Delivery Advice (AI-Powered)
- `POST /functions/v1/post-delivery-advice/advice` - Get general advice
- `POST /functions/v1/post-delivery-advice/breastfeeding` - Get breastfeeding advice
- `POST /functions/v1/post-delivery-advice/recovery` - Get recovery advice
- `POST /functions/v1/post-delivery-advice/mental-health` - Get mental health advice
- `POST /functions/v1/post-delivery-advice/stretch-marks` - Get stretch mark advice
- `GET /functions/v1/post-delivery-advice/topics` - Get advice categories

### Community Features
- `GET /api/community/posts` - Get community posts
- `POST /api/community/posts` - Create new post
- `GET /api/community/groups` - Get support groups
- `POST /api/community/groups/{id}/join` - Join support group
- `POST /api/community/posts/{id}/like` - Like/unlike post
- `POST /api/community/posts/{id}/comments` - Add comment

### Appointments & Healthcare
- `POST /api/appointments` - Schedule appointment
- `GET /api/appointments` - Get appointments
- `PUT /api/appointments/{id}` - Update appointment
- `DELETE /api/appointments/{id}` - Cancel appointment

### Emergency & Resources
- `POST /api/emergency-contacts` - Add emergency contact
- `GET /api/emergency-contacts` - Get emergency contacts
- `GET /api/health-articles` - Get health library articles
- `GET /api/health-articles/{id}` - Get specific article
- `GET /api/baby-milestones` - Get baby development milestones

### Analytics & Insights
- `GET /api/analytics/overview` - Get health overview
- `GET /api/analytics/trends` - Get health trends
- `GET /api/analytics/risk-assessment` - Get risk analysis

## Documentation

All documentation files are located in the `docs/` folder:
- [ML Model Integration Guide](docs/ML_MODEL_INTEGRATION.md) - How to integrate real ML models
- Setup guides
- Implementation summaries
- Integration guides

## Testing

Test files are located in the `tests/` folder. Run individual tests as needed.