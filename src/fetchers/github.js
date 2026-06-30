const axios = require('axios');

async function fetchGithubStats(username) {
  try {
    const headers = {};
    if (process.env.GITHUB_TOKEN) {
      headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
    }

    const response = await axios.get(`https://api.github.com/users/${username}`, { headers });
    const data = response.data;

    return {
      success: true,
      data: {
        rank: 'N/A', // GitHub doesn't have a direct rank system we can easily fetch
        problemsSolved: data.public_repos, // Using repos as a proxy for "problems solved" for the UI, or could just store it in extraData
        extraData: JSON.stringify({
          publicRepos: data.public_repos,
          followers: data.followers,
          following: data.following,
          bio: data.bio,
          avatarUrl: data.avatar_url,
          name: data.name
        })
      }
    };
  } catch (error) {
    return {
      success: false,
      error: error.response?.data?.message || error.message
    };
  }
}

module.exports = fetchGithubStats;
