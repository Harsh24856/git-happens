# Supabase Authentication Implementation Guide

## Overview
This implementation replaces the custom JWT authentication with Supabase Authentication, providing a more robust and secure authentication system.

## What's Been Implemented

### 1. Frontend Changes

#### New Files Created:
- `Front/src/lib/supabase.js` - Supabase client configuration
- `Front/src/contexts/AuthContext.jsx` - React context for authentication state
- `Front/.env` - Environment variables for frontend

#### Updated Files:
- `Front/App.jsx` - Now uses AuthProvider and updated routing
- `Front/Components/SignIn.jsx` - Uses Supabase authentication
- `Front/Components/SignUp.jsx` - Uses Supabase authentication  
- `Front/Components/Navbar.jsx` - Uses auth context
- `Front/Components/ProtectedRoute.jsx` - Uses auth context with loading state
- `Front/src/utils/api.js` - Updated to use Supabase session tokens

### 2. Backend Changes

#### New Files Created:
- `back/express/middleware/supabaseAuth.js` - Middleware for Supabase token verification
- `back/express/routes/supabaseAuth.js` - New authentication routes
- `supabase_auth_setup.sql` - Database setup for authentication

#### Updated Files:
- `back/express/server.js` - Added new auth routes and middleware
- `back/express/routes/maternal_health_supabase.js` - Already compatible with new auth

## Setup Instructions

### 1. Database Setup
Run the SQL commands in `supabase_auth_setup.sql` in your Supabase SQL Editor:

```sql
-- This will create:
-- - profiles table for additional user data
-- - RLS policies for security
-- - Triggers for automatic profile creation
-- - Updated maternal health records structure
```

### 2. Environment Variables
Make sure your environment variables are set:

**Backend (.env):**
```env
SUPABASE_URL="https://apxppnxczfxamqvmvbmx.supabase.co"
SUPABASE_ANON_KEY="your_anon_key_here"
```

**Frontend (.env):**
```env
VITE_SUPABASE_URL=https://apxppnxczfxamqvmvbmx.supabase.co
VITE_SUPABASE_ANON_KEY=your_anon_key_here
VITE_API_URL=http://localhost:3000
```

### 3. Install Dependencies
Dependencies have been installed:
- Frontend: `@supabase/supabase-js`
- Backend: `@supabase/supabase-js`

## Features Implemented

### Authentication Features:
- ✅ User registration with email/password
- ✅ User login with email/password  
- ✅ Automatic session management
- ✅ Protected routes
- ✅ User profile storage
- ✅ Secure logout
- ✅ Token-based API authentication

### Security Features:
- ✅ Row Level Security (RLS) policies
- ✅ JWT token verification
- ✅ Automatic session refresh
- ✅ Secure password handling by Supabase

## API Endpoints

### New Authentication Endpoints:
- `POST /api/auth/signup` - Register new user
- `POST /api/auth/signin` - Login user
- `POST /api/auth/signout` - Logout user
- `GET /api/auth/profile` - Get user profile

### Updated Protected Endpoints:
- `POST /api/maternal-health/records` - Create health record (requires auth)
- `GET /api/maternal-health/records` - Get user's health records (requires auth)
- `GET /api/post-delivery/*` - All post-delivery advice endpoints (requires auth)

## How It Works

### Frontend Flow:
1. User signs up/in through Supabase Auth
2. AuthContext manages authentication state
3. API calls automatically include Supabase session token
4. Protected routes check authentication status

### Backend Flow:
1. Middleware verifies Supabase JWT tokens
2. User information extracted from token
3. Database operations use authenticated user ID
4. RLS policies ensure data isolation

## Migration from Old System

### Backward Compatibility:
- Old JWT routes (`/login`, `/register`) still work
- New Supabase routes available at `/api/auth/*`
- Maternal health endpoints updated to use new auth

### Data Migration:
- Existing users need to re-register with Supabase
- Old user data can be migrated manually if needed
- New users automatically get profile entries

## Testing the Implementation

### 1. Start the servers:
```bash
# Backend
cd back/express
npm start

# Frontend  
cd Front
npm run dev
```

### 2. Test authentication:
- Visit `http://localhost:5173`
- Try signing up with a new account
- Test login/logout functionality
- Access protected routes

### 3. Test API endpoints:
```bash
# Health check
curl http://localhost:3000/

# Test protected endpoint (should fail without auth)
curl http://localhost:3000/api/maternal-health/records
```

## Benefits of Supabase Auth

### For Users:
- More secure authentication
- Better session management
- Email verification (if enabled)
- Password reset functionality

### For Developers:
- No need to manage JWT secrets
- Built-in security best practices
- Automatic session refresh
- Real-time auth state changes
- Easy integration with database

### For Production:
- Enterprise-grade security
- Scalable authentication
- Built-in rate limiting
- Audit logs
- Multi-factor authentication support

## Next Steps

1. **Enable Email Confirmation** (optional):
   - Go to Supabase Dashboard > Authentication > Settings
   - Enable "Enable email confirmations"

2. **Add Password Reset**:
   - Frontend component for password reset
   - Email templates in Supabase

3. **Add Social Login** (optional):
   - Google, GitHub, etc. providers
   - Configure in Supabase Dashboard

4. **Profile Management**:
   - User profile editing
   - Avatar upload
   - Additional user metadata

## Troubleshooting

### Common Issues:

1. **"Invalid token" errors**:
   - Check environment variables
   - Verify Supabase project is active
   - Check token expiration

2. **CORS issues**:
   - Verify frontend URL in Supabase settings
   - Check CORS configuration in backend

3. **Database connection issues**:
   - Verify Supabase credentials
   - Check RLS policies
   - Ensure tables exist

### Debug Steps:
1. Check browser console for errors
2. Verify network requests in dev tools
3. Check Supabase logs in dashboard
4. Test API endpoints directly

This implementation provides a solid foundation for secure authentication in your maternal health application!