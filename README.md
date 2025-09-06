# R2 CDN Worker

A Cloudflare Worker that provides CDN functionality for R2 storage with authentication and caching.

## Features
- Token-based authentication
- Rate limiting
- Intelligent caching strategies
- R2 storage integration

## Setup
1. Copy `.env.example` to `.env` and fill in your values
2. Install dependencies: `npm install`
3. Set up secrets: See `docs/DEPLOYMENT.md`
4. Deploy: `npm run deploy`

## Development
- Local development: `npm run dev`
- Run tests: `npm test`