# PowerShell script to deploy Supabase Edge Functions
# Run this script from the project root directory

Write-Host "🚀 Deploying Backend Functions to Supabase Edge Functions" -ForegroundColor Green
Write-Host "=================================================" -ForegroundColor Green

# Check if Supabase CLI is available via npx
try {
    $supabaseVersion = npx supabase --version
    Write-Host "✅ Supabase CLI found: $supabaseVersion" -ForegroundColor Green
} catch {
    Write-Host "❌ Supabase CLI not found. Please ensure npm is installed" -ForegroundColor Red
    exit 1
}

# Check if user is logged in
try {
    npx supabase projects list | Out-Null
    Write-Host "✅ Supabase CLI authenticated" -ForegroundColor Green
} catch {
    Write-Host "❌ Please login to Supabase first:" -ForegroundColor Red
    Write-Host "   npx supabase login" -ForegroundColor Yellow
    exit 1
}

# Set environment variables
Write-Host "🔧 Setting environment variables..." -ForegroundColor Blue
try {
    npx supabase secrets set GEMINI_API_KEY="AIzaSyDWy-6oXj2EgoaODJ1pzfsbOEdPiFfH0M0"
    Write-Host "✅ GEMINI_API_KEY set successfully" -ForegroundColor Green
} catch {
    Write-Host "⚠️  Warning: Could not set GEMINI_API_KEY" -ForegroundColor Yellow
}

# Deploy maternal health function
Write-Host "📦 Deploying maternal-health function..." -ForegroundColor Blue
try {
    npx supabase functions deploy maternal-health
    Write-Host "✅ maternal-health function deployed successfully" -ForegroundColor Green
} catch {
    Write-Host "❌ Failed to deploy maternal-health function" -ForegroundColor Red
    Write-Host "Error: $_" -ForegroundColor Red
}

# Deploy post-delivery advice function
Write-Host "📦 Deploying post-delivery-advice function..." -ForegroundColor Blue
try {
    npx supabase functions deploy post-delivery-advice
    Write-Host "✅ post-delivery-advice function deployed successfully" -ForegroundColor Green
} catch {
    Write-Host "❌ Failed to deploy post-delivery-advice function" -ForegroundColor Red
    Write-Host "Error: $_" -ForegroundColor Red
}

# List deployed functions
Write-Host "📋 Listing deployed functions..." -ForegroundColor Blue
try {
    npx supabase functions list
} catch {
    Write-Host "⚠️  Could not list functions" -ForegroundColor Yellow
}

Write-Host ""
Write-Host "🎉 Deployment Complete!" -ForegroundColor Green
Write-Host "=================================================" -ForegroundColor Green
Write-Host "Your functions are now available at:" -ForegroundColor Cyan
Write-Host "• Maternal Health: https://apxppnxczfxamqvmvbmx.supabase.co/functions/v1/maternal-health" -ForegroundColor Cyan
Write-Host "• Post-Delivery Advice: https://apxppnxczfxamqvmvbmx.supabase.co/functions/v1/post-delivery-advice" -ForegroundColor Cyan
Write-Host ""
Write-Host "Next steps:" -ForegroundColor Yellow
Write-Host "1. Update your frontend API URLs to use the new endpoints" -ForegroundColor White
Write-Host "2. Test the functions with your frontend application" -ForegroundColor White
Write-Host "3. Monitor function logs in the Supabase dashboard" -ForegroundColor White
Write-Host ""
Write-Host "📖 See deploy-functions.md for detailed documentation" -ForegroundColor Blue