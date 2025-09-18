# Deploy Backend Functions to Supabase

This guide will help you deploy your Express.js backend functions to Supabase Edge Functions.

## Prerequisites

1. **Supabase CLI** (available via npx - no installation needed):
   ```bash
   npx supabase --version
   ```

2. **Login to Supabase**:
   ```bash
   npx supabase login
   ```

3. **Link your project**:
   ```bash
   npx supabase link --project-ref apxppnxczfxamqvmvbmx
   ```

## Deployment Steps

### 1. Set Environment Variables

First, set your environment variables in Supabase:

```bash
# Set Gemini API Key
npx supabase secrets set GEMINI_API_KEY=AIzaSyDWy-6oXj2EgoaODJ1pzfsbOEdPiFfH0M0

# Verify secrets are set
npx supabase secrets list
```

### 2. Deploy Edge Functions

Deploy both functions:

```bash
# Deploy maternal health function
npx supabase functions deploy maternal-health

# Deploy post-delivery advice function
npx supabase functions deploy post-delivery-advice
```

### 3. Test the Functions

Test your deployed functions:

```bash
# Test maternal health function
curl -X POST 'https://apxppnxczfxamqvmvbmx.supabase.co/functions/v1/maternal-health' \
  -H 'Authorization: Bearer YOUR_USER_JWT_TOKEN' \
  -H 'Content-Type: application/json' \
  -d '{
    "age": 25,
    "systolic_bp": 120,
    "diastolic_bp": 80,
    "bs": 6.1,
    "body_temp": 98.6,
    "heart_rate": 72,
    "risk_level": "low"
  }'

# Test post-delivery advice function
curl -X POST 'https://apxppnxczfxamqvmvbmx.supabase.co/functions/v1/post-delivery-advice/advice' \
  -H 'Authorization: Bearer YOUR_USER_JWT_TOKEN' \
  -H 'Content-Type: application/json' \
  -d '{
    "query": "How can I improve my milk supply?",
    "context": {"category": "breastfeeding"}
  }'
```

## Function Endpoints

### Maternal Health Function
- **Base URL**: `https://apxppnxczfxamqvmvbmx.supabase.co/functions/v1/maternal-health`
- **Endpoints**:
  - `POST /` - Create new record
  - `GET /` - Get user records
  - `GET /?id=<record_id>` - Get specific record
  - `PUT /?id=<record_id>` - Update record
  - `DELETE /?id=<record_id>` - Delete record
  - `GET /stats` - Get user statistics

### Post-Delivery Advice Function
- **Base URL**: `https://apxppnxczfxamqvmvbmx.supabase.co/functions/v1/post-delivery-advice`
- **Endpoints**:
  - `POST /advice` - General advice
  - `POST /breastfeeding` - Breastfeeding help
  - `POST /recovery` - Recovery tips
  - `POST /stretch-marks` - Stretch mark advice
  - `POST /mental-health` - Mental health support
  - `GET /topics` - Get available topics

## Update Frontend API URLs

Update your frontend API configuration to use the new Supabase Edge Function URLs:

```javascript
// In your frontend API configuration
const API_BASE_URL = 'https://apxppnxczfxamqvmvbmx.supabase.co/functions/v1'

// Update endpoints
const endpoints = {
  maternalHealth: `${API_BASE_URL}/maternal-health`,
  postDeliveryAdvice: `${API_BASE_URL}/post-delivery-advice`
}
```

## Authentication

All functions require authentication. Make sure to include the user's JWT token in the Authorization header:

```javascript
const token = await supabase.auth.getSession()
const headers = {
  'Authorization': `Bearer ${token.data.session?.access_token}`,
  'Content-Type': 'application/json'
}
```

## Rate Limiting

The post-delivery advice function includes rate limiting:
- **Limit**: 10 requests per 15 minutes per user
- **Response**: 429 status code when limit exceeded

## Monitoring

Monitor your functions in the Supabase dashboard:
1. Go to your project dashboard
2. Navigate to "Edge Functions"
3. View logs and metrics for each function

## Troubleshooting

### Common Issues:

1. **Environment Variables Not Set**:
   ```bash
   supabase secrets set GEMINI_API_KEY=your-key-here
   ```

2. **Authentication Errors**:
   - Ensure JWT token is valid and not expired
   - Check that user is properly authenticated

3. **CORS Issues**:
   - Functions include CORS headers for all origins
   - Ensure frontend is sending proper headers

4. **Function Timeout**:
   - Edge Functions have a 60-second timeout
   - Optimize AI API calls if needed

### Logs and Debugging:

```bash
# View function logs
npx supabase functions logs maternal-health
npx supabase functions logs post-delivery-advice

# Deploy with verbose output
npx supabase functions deploy maternal-health --debug
```

## Migration Complete

Your Express.js backend has been successfully migrated to Supabase Edge Functions! The functions provide:

✅ **Serverless scaling** - Automatic scaling based on demand  
✅ **Built-in authentication** - Integrated with Supabase Auth  
✅ **Global deployment** - Edge functions run close to users  
✅ **Cost-effective** - Pay only for what you use  
✅ **TypeScript support** - Better development experience  

You can now decommission your Express.js server and rely entirely on Supabase Edge Functions for your backend needs.