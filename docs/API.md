# API Documentation

## Endpoints

### GET /{filepath}

Retrieve a file from R2 storage.

**Parameters:**
- `token` (query): Authentication token
- `filepath` (path): Path to the file in R2

**Response:**
- Success: File content with appropriate cache headers
- Error: JSON error response