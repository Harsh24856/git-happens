// Simple in-memory rate limiter for Gemini API calls
class RateLimiter {
  constructor() {
    this.requests = new Map(); // userId -> { count, resetTime }
    this.maxRequests = 10; // Max requests per window
    this.windowMs = 60 * 1000; // 1 minute window
  }

  isAllowed(userId) {
    const now = Date.now();
    const userRequests = this.requests.get(userId);

    if (!userRequests) {
      // First request for this user
      this.requests.set(userId, {
        count: 1,
        resetTime: now + this.windowMs
      });
      return true;
    }

    if (now > userRequests.resetTime) {
      // Window has expired, reset
      this.requests.set(userId, {
        count: 1,
        resetTime: now + this.windowMs
      });
      return true;
    }

    if (userRequests.count >= this.maxRequests) {
      // Rate limit exceeded
      return false;
    }

    // Increment count
    userRequests.count++;
    return true;
  }

  getRemainingRequests(userId) {
    const userRequests = this.requests.get(userId);
    if (!userRequests) return this.maxRequests;
    
    const now = Date.now();
    if (now > userRequests.resetTime) return this.maxRequests;
    
    return Math.max(0, this.maxRequests - userRequests.count);
  }

  getResetTime(userId) {
    const userRequests = this.requests.get(userId);
    if (!userRequests) return null;
    
    const now = Date.now();
    if (now > userRequests.resetTime) return null;
    
    return userRequests.resetTime;
  }

  // Clean up expired entries periodically
  cleanup() {
    const now = Date.now();
    for (const [userId, data] of this.requests.entries()) {
      if (now > data.resetTime) {
        this.requests.delete(userId);
      }
    }
  }
}

const rateLimiter = new RateLimiter();

// Clean up expired entries every 5 minutes
setInterval(() => {
  rateLimiter.cleanup();
}, 5 * 60 * 1000);

const geminiRateLimit = (req, res, next) => {
  const userId = req.user?.id || req.ip; // Use user ID if available, otherwise IP
  
  if (!rateLimiter.isAllowed(userId)) {
    const resetTime = rateLimiter.getResetTime(userId);
    const resetIn = resetTime ? Math.ceil((resetTime - Date.now()) / 1000) : 60;
    
    return res.status(429).json({
      error: 'Too many requests. Please try again later.',
      retryAfter: resetIn,
      maxRequests: rateLimiter.maxRequests,
      windowMs: rateLimiter.windowMs
    });
  }

  // Add rate limit info to response headers
  const remaining = rateLimiter.getRemainingRequests(userId);
  res.set({
    'X-RateLimit-Limit': rateLimiter.maxRequests,
    'X-RateLimit-Remaining': remaining,
    'X-RateLimit-Reset': rateLimiter.getResetTime(userId)
  });

  next();
};

module.exports = { geminiRateLimit, rateLimiter };