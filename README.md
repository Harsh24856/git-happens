# Maatri Care - Maternal Health Platform

A comprehensive maternal health platform built with React frontend and Express backend, integrated with Supabase for authentication and data management.

## Project Structure

```
├── Front/                  # React frontend application
│   ├── Components/         # React components
│   ├── src/               # Source files (contexts, utils, etc.)
│   └── public/            # Static assets
├── back/                  # Backend services
│   ├── express/           # Express.js API server
│   ├── python/            # Python services
│   └── models/            # Data models
├── supabase/              # Supabase configuration and functions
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
Run the setup scripts in the `scripts/` folder to configure your Supabase instance.

## Features

### Pre-Pregnancy Risk Assessment
- Comprehensive data collection form for pre-pregnancy health assessment
- ML-powered risk analysis (currently simulated, see [ML Model Integration Guide](docs/ML_MODEL_INTEGRATION.md))
- Risk prediction for 15 different pregnancy complications
- Secure data storage with user authentication

### Post-Delivery Support
- AI-powered advice using Gemini API
- Personalized recommendations based on user data
- Multiple support categories (breastfeeding, recovery, mental health, etc.)

### Maternal Health Records
- Health data tracking and management
- Statistical analysis and trends
- Secure cloud storage with Supabase

## API Endpoints

### Pre-Pregnancy Assessment
- `POST /functions/v1/pre-pregnancy` - Create new pre-pregnancy record with ML analysis
- `GET /functions/v1/pre-pregnancy` - Get user's pre-pregnancy records
- `GET /functions/v1/pre-pregnancy?id={id}` - Get specific record
- `PUT /functions/v1/pre-pregnancy?id={id}` - Update record
- `DELETE /functions/v1/pre-pregnancy?id={id}` - Delete record

### Maternal Health
- `POST /functions/v1/maternal-health` - Create health record
- `GET /functions/v1/maternal-health` - Get health records
- `GET /functions/v1/maternal-health/stats` - Get health statistics

### Post-Delivery Advice
- `POST /functions/v1/post-delivery-advice/advice` - Get general advice
- `POST /functions/v1/post-delivery-advice/breastfeeding` - Get breastfeeding advice
- `POST /functions/v1/post-delivery-advice/recovery` - Get recovery advice
- `POST /functions/v1/post-delivery-advice/mental-health` - Get mental health advice

## Documentation

All documentation files are located in the `docs/` folder:
- [ML Model Integration Guide](docs/ML_MODEL_INTEGRATION.md) - How to integrate real ML models
- Setup guides
- Implementation summaries
- Integration guides

## Testing

Test files are located in the `tests/` folder. Run individual tests as needed.