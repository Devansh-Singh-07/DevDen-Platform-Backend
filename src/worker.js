const fetchGithubStats = require('./fetchers/github');
const fetchLeetcodeStats = require('./fetchers/leetcode');
const fetchCodeforcesStats = require('./fetchers/codeforces');
const fetchGfgStats = require('./fetchers/gfg');
const fetchCodechefStats = require('./fetchers/codechef');

async function fetchStatsForPlatform(platformId, username) {
  switch (platformId) {
    case 'github':
      return await fetchGithubStats(username);
    case 'leetcode':
      return await fetchLeetcodeStats(username);
    case 'codeforces':
      return await fetchCodeforcesStats(username);
    case 'gfg':
      return await fetchGfgStats(username);
    case 'codechef':
      return await fetchCodechefStats(username);
    default:
      return { success: false, error: `Unknown platform: ${platformId}` };
  }
}

module.exports = { fetchStatsForPlatform };
