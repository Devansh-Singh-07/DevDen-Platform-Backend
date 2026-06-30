const axios = require('axios');

async function fetchLeetcodeStats(username) {
  try {
    const query = `
      query getUserProfile($username: String!) {
        matchedUser(username: $username) {
          username
          profile { ranking }
          submitStats: submitStatsGlobal {
            acSubmissionNum { difficulty, count }
          }
        }
        userContestRanking(username: $username) {
          rating
          attendedContestsCount
        }
      }
    `;

    const response = await axios.post('https://leetcode.com/graphql/', {
      query,
      variables: { username }
    }, {
      headers: {
        'Content-Type': 'application/json'
      }
    });

    const data = response.data.data;
    
    if (!data || !data.matchedUser) {
      return { success: false, error: "User not found" };
    }

    const matchedUser = data.matchedUser;
    const ranking = matchedUser.profile?.ranking;
    
    // Calculate total solved
    let problemsSolved = 0;
    const stats = matchedUser.submitStats?.acSubmissionNum || [];
    const allStat = stats.find(s => s.difficulty === "All");
    if (allStat) {
        problemsSolved = allStat.count;
    }

    const contestData = data.userContestRanking || {};

    return {
      success: true,
      data: {
        rating: contestData.rating ? Math.round(contestData.rating) : null,
        rank: ranking ? ranking.toString() : null,
        problemsSolved: problemsSolved,
        contestsAttended: contestData.attendedContestsCount || 0,
        extraData: JSON.stringify({
          stats: stats
        })
      }
    };
  } catch (error) {
    return {
      success: false,
      error: error.message
    };
  }
}

module.exports = fetchLeetcodeStats;
