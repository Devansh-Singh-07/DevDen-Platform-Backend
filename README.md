# DevDen Platform Backend

Stateless Node.js API that fetches coding profile stats from external platforms.

## Supported Platforms
- **GitHub** — Official REST API
- **LeetCode** — GraphQL API
- **Codeforces** — Official REST API
- **GeeksForGeeks** — HTML scraping
- **CodeChef** — HTML scraping

## Setup

```bash
npm install
npm start
```

Server runs on `http://localhost:3001` by default.

## API

### `GET /api/health`
Health check.

### `POST /api/fetch-stats`
Fetch stats for one or more platforms.

**Request:**
```json
{
  "platforms": [
    { "platformId": "github", "username": "torvalds" },
    { "platformId": "leetcode", "username": "neal_wu" },
    { "platformId": "codeforces", "username": "tourist" }
  ]
}
```

**Response:**
```json
{
  "results": [
    {
      "platformId": "github",
      "success": true,
      "data": { "rating": null, "problemsSolved": 7, "extraData": "..." }
    }
  ]
}
```

## Environment Variables (optional)

Create a `.env` file:
```env
PORT=3001
GITHUB_TOKEN=ghp_xxx   # Optional, increases GitHub rate limit to 5000/hr
```

## Deployment
Deploy to Render, Railway, or any Node.js host. Set the start command to `npm start`.
