// Simple in-memory rate limiter (for production, use Durable Objects or external store)
const requestCounts = new Map();

export function checkRateLimit(clientIP, maxRequests = 100, windowMs = 60000) {
  if (!clientIP) return true; // Allow if no IP detected
  
  const now = Date.now();
  const windowStart = now - windowMs;
  
  // Clean old entries
  for (const [ip, requests] of requestCounts.entries()) {
    requestCounts.set(ip, requests.filter(time => time > windowStart));
    if (requestCounts.get(ip).length === 0) {
      requestCounts.delete(ip);
    }
  }
  
  // Check current IP
  const ipRequests = requestCounts.get(clientIP) || [];
  
  if (ipRequests.length >= maxRequests) {
    return false; // Rate limit exceeded
  }
  
  // Add current request
  ipRequests.push(now);
  requestCounts.set(clientIP, ipRequests);
  
  return true;
}