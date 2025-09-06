export const SAMPLE_REQUESTS = {
  validRequest: {
    url: 'https://example.com/image.jpg?token=valid-token',
    headers: { 'CF-Connecting-IP': '127.0.0.1' }
  },
  invalidRequest: {
    url: 'https://example.com/image.jpg',
    headers: {}
  }
};