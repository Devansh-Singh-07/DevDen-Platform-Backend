const axios = require('axios');

async function fetchCodeforcesStats(username) {
  try {
    const response = await axios.get(`https://codeforces.com/api/user.info?handles=${username}`);
    const data = response.data;
    
    if (data.status !== "OK" || !data.result || data.result.length === 0) {
      return { success: false, error: data.comment || "User not found" };
    }

    const user = data.result[0];

    return {
      success: true,
      data: {
        rating: user.rating || 0,
        maxRating: user.maxRating || 0,
        rank: user.rank || "unrated",
        extraData: JSON.stringify({
          maxRank: user.maxRank,
          contribution: user.contribution,
          avatar: user.avatar
        })
      }
    };
  } catch (error) {
    return {
      success: false,
      error: error.response?.data?.comment || error.message
    };
  }
}

module.exports = fetchCodeforcesStats;
