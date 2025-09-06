import { createR2Client } from '../r2/client.js';
import { validateToken } from '../auth/tokenValidator.js';
import { checkRateLimit } from '../auth/rateLimiter.js';
import { getCacheStrategy } from '../cache/strategy.js';
import { errorResponse, successResponse } from '../utils/responses.js';

export async function handleRequest(request, env, ctx) {
  const url = new URL(request.url);
  const filePath = url.pathname.slice(1);
  
  if (!filePath) {
    return errorResponse('File path required', 400);
  }
  
  // Rate limiting
  const clientIP = request.headers.get('CF-Connecting-IP');
  if (!checkRateLimit(clientIP)) {
    return errorResponse('Rate limit exceeded', 429);
  }
  
  // Authentication
  const token = url.searchParams.get('token');
  if (!validateToken(token, env)) {
    return errorResponse('Unauthorized', 401);
  }
  
  try {
    // Check cache first
    const cache = caches.default;
    const cacheKey = new Request(url.toString(), request);
    let response = await cache.match(cacheKey);
    
    if (!response) {
      // Fetch from R2
      const r2Client = createR2Client(env);
      response = await r2Client.getObject(filePath);
      
      if (response.ok) {
        // Apply cache strategy
        const cacheHeaders = getCacheStrategy(filePath);
        response = new Response(response.body, {
          status: response.status,
          headers: { ...response.headers, ...cacheHeaders }
        });
        
        ctx.waitUntil(cache.put(cacheKey, response.clone()));
      }
    }
    
    return response;
  } catch (error) {
    return errorResponse(`Error: ${error.message}`, 500);
  }
}
