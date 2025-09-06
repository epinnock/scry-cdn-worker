export function getCacheStrategy(filePath) {
  const extension = filePath.split('.').pop()?.toLowerCase();
  
  switch (extension) {
    case 'jpg':
    case 'jpeg':
    case 'png':
    case 'gif':
    case 'webp':
      return {
        'Cache-Control': 'public, max-age=86400', // 24 hours
        'CDN-Cache-Control': 'public, max-age=604800', // 7 days
      };
    
    case 'css':
    case 'js':
      return {
        'Cache-Control': 'public, max-age=3600', // 1 hour
        'CDN-Cache-Control': 'public, max-age=86400', // 24 hours
      };
    
    default:
      return {
        'Cache-Control': 'public, max-age=1800', // 30 minutes
        'CDN-Cache-Control': 'public, max-age=3600', // 1 hour
      };
  }
}