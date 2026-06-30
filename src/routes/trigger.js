const express = require('express');
const { fetchStatsForPlatform } = require('../worker');

const router = express.Router();

// POST /api/fetch-stats
// Fetches stats for multiple platforms at once (for a single user session).
// Body: { platforms: [{ platformId: "leetcode", username: "neal_wu" }, ...] }
// Returns results immediately — caller (iOS app) saves to Convex.
router.post('/fetch-stats', async (req, res) => {
    const { platforms } = req.body;
    
    if (!platforms || !Array.isArray(platforms) || platforms.length === 0) {
        return res.status(400).json({ success: false, error: "Missing or empty 'platforms' array" });
    }
    
    const results = [];
    
    for (const p of platforms) {
        if (!p.platformId || !p.username) {
            results.push({ platformId: p.platformId || 'unknown', success: false, error: 'Missing platformId or username' });
            continue;
        }
        
        console.log(`Fetching ${p.platformId} for ${p.username}...`);
        const result = await fetchStatsForPlatform(p.platformId, p.username);
        results.push({ platformId: p.platformId, ...result });
    }
    
    res.json({ results });
});

module.exports = router;
