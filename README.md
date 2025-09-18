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

## Documentation

All documentation files are located in the `docs/` folder:
- Setup guides
- Implementation summaries
- Integration guides

## Testing

Test files are located in the `tests/` folder. Run individual tests as needed.