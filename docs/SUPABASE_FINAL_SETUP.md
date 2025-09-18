# 🚀 Complete Supabase Setup Guide

Your Edge Functions are deployed! Now let's set up authentication and database security.

## 📋 **Current Status**
✅ **Supabase CLI** - Working via npx  
✅ **Edge Functions** - Deployed and live  
✅ **Project Linked** - Connected to apxppnxczfxamqvmvbmx  
⚠️ **Database Setup** - Needs configuration  
⚠️ **Authentication** - Needs RLS policies  

## 🗄️ **Step 1: Database Setup**

### Option A: Automatic Setup (Recommended)
```powershell
.\setup-supabase-auth.ps1
```

### Option B: Manual Setup
1. Go to your [Supabase SQL Editor](https://supabase.com/dashboard/project/apxppnxczfxamqvmvbmx/sql)
2. Copy the entire contents of `supabase-complete-setup.sql`
3. Paste it in the SQL editor
4. Click **"Run"** to execute

## 🔐 **Step 2: Authentication Configuration**

Go to [Authentication Settings](https://supabase.com/dashboard/project/apxppnxczfxamqvmvbmx/auth/settings) and configure:

### **Email Settings:**
- ✅ **Enable email signup**: ON
- ✅ **Enable email confirmations**: OFF (for development)
- ✅ **Site URL**: `http://localhost:3000`
- ✅ **Redirect URLs**: `http://localhost:3000`

### **Security Settings:**
- ✅ **JWT expiry**: 3600 seconds (1 hour)
- ✅ **Enable refresh token rotation**: ON
- ✅ **Enable signup**: ON

## 🧪 **Step 3: Test Everything**

Run the complete test:
```powershell
node test-supabase-complete.js
```

## 📊 **What Gets Created**

### **Tables:**
1. **`profiles`** - User profile information
   - Links to `auth.users`
   - Stores username, govt_id, full_name, etc.
   - RLS enabled

2. **`maternal_health_records`** - Health data
   - Links to authenticated users
   - Stores age, BP, heart rate, etc.
   - RLS policies for user data isolation

### **Security Features:**
- 🔒 **Row Level Security (RLS)** - Users can only see their own data
- 🛡️ **Data Validation** - Constraints on health values
- 🔑 **Automatic Profile Creation** - Profile created on user signup
- 📈 **Performance Indexes** - Fast queries
- 🔄 **Realtime Updates** - Live data sync

### **Functions:**
- `handle_new_user()` - Creates profile on signup
- `get_user_maternal_health_stats()` - Statistics helper
- `update_updated_at_column()` - Timestamp updates

## 🌐 **Your Live URLs**

### **Edge Functions:**
- **Maternal Health**: `https://apxppnxczfxamqvmvbmx.supabase.co/functions/v1/maternal-health`
- **Post-Delivery Advice**: `https://apxppnxczfxamqvmvbmx.supabase.co/functions/v1/post-delivery-advice`

### **Dashboard Links:**
- **Project**: https://supabase.com/dashboard/project/apxppnxczfxamqvmvbmx
- **SQL Editor**: https://supabase.com/dashboard/project/apxppnxczfxamqvmvbmx/sql
- **Authentication**: https://supabase.com/dashboard/project/apxppnxczfxamqvmvbmx/auth/users
- **Database**: https://supabase.com/dashboard/project/apxppnxczfxamqvmvbmx/editor

## 🔧 **Frontend Integration**

Update your frontend to use the new Edge Functions:

```javascript
// Use the updated API from frontend-api-update.js
import { maternalHealthAPI, postDeliveryAPI } from './utils/api'

// Example: Create a health record
const record = await maternalHealthAPI.createRecord({
  age: 25,
  systolic_bp: 120,
  diastolic_bp: 80,
  heart_rate: 72,
  risk_level: 'low'
})

// Example: Get AI advice
const advice = await postDeliveryAPI.getAdvice(
  'How can I improve my milk supply?',
  { category: 'breastfeeding' }
)
```

## 🔑 **Database Credentials**

- **Host**: `db.apxppnxczfxamqvmvbmx.supabase.co`
- **Database**: `postgres`
- **Username**: `postgres`
- **Password**: `Sihsupabase#123`
- **Port**: `5432`

## 🚨 **Troubleshooting**

### **Common Issues:**

1. **"relation does not exist"**
   - Run the SQL setup in the dashboard
   - Check table creation in the Database tab

2. **"RLS policy violation"**
   - User not authenticated
   - Check JWT token in requests

3. **"Invalid JWT"**
   - Token expired (1 hour default)
   - User needs to sign in again

4. **Edge Function timeout**
   - Check Gemini API key is set
   - Verify function logs in dashboard

### **Debug Commands:**
```powershell
# Check function logs
npx supabase functions logs maternal-health
npx supabase functions logs post-delivery-advice

# List secrets
npx supabase secrets list

# Check project status
npx supabase projects list
```

## ✅ **Verification Checklist**

- [ ] SQL setup executed successfully
- [ ] Authentication settings configured
- [ ] Test user can register/login
- [ ] Edge Functions respond correctly
- [ ] RLS policies working (users see only their data)
- [ ] Frontend updated with new API endpoints
- [ ] Gemini API key working in functions

## 🎉 **You're All Set!**

Your Supabase backend is now:
- 🌍 **Globally distributed** via Edge Functions
- 🔒 **Secure** with RLS and authentication
- 🚀 **Scalable** and serverless
- 💰 **Cost-effective** pay-per-use
- 🔄 **Real-time** capable

Your Express.js server can now be retired! 🎊