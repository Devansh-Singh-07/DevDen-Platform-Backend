const axios = require('axios');
const cheerio = require('cheerio');

async function fetchCodechefStats(username) {
  try {
    const response = await axios.get(`https://www.codechef.com/users/${username}`, {
        headers: {
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
        }
    });
    
    const html = response.data;
    const $ = cheerio.load(html);
    
    // Rating
    let rating = 0;
    const ratingText = $('.rating-number').text().trim();
    if (ratingText) {
        rating = parseInt(ratingText, 10) || 0;
    } else {
        // Some users might have it elsewhere or be unrated
         return { success: false, error: "User not found or unrated" };
    }
    
    // Stars
    let stars = 1;
    const starsText = $('.rating-star').text().trim();
    if (starsText && starsText.includes('★')) {
        stars = parseInt(starsText.replace(/[^0-9]/g, ''), 10) || 1;
    }
    
    // Ranks
    let globalRank = "N/A";
    const ranks = $('.inline-list li a strong');
    if (ranks.length >= 1) {
        globalRank = $(ranks[0]).text().trim();
    }
    
    // Problems Solved (Fully + Partially)
    let problemsSolved = 0;
    const problemsText = $('h3:contains("Total Problems Solved")').text();
    if (problemsText) {
        const match = problemsText.match(/Total Problems Solved:\s*(\d+)/);
        if (match && match[1]) {
            problemsSolved = parseInt(match[1], 10);
        }
    }

    return {
      success: true,
      data: {
        rating: rating,
        rank: globalRank,
        problemsSolved: problemsSolved,
        extraData: JSON.stringify({
            stars: stars
        })
      }
    };
  } catch (error) {
    if (error.response && error.response.status === 404) {
        return { success: false, error: "User not found" };
    }
    return {
      success: false,
      error: error.message
    };
  }
}

module.exports = fetchCodechefStats;
