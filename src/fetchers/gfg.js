const axios = require('axios');
const cheerio = require('cheerio');

async function fetchGfgStats(username) {
  try {
    const response = await axios.get(`https://www.geeksforgeeks.org/user/${username}/`, {
        headers: {
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
        }
    });
    
    const html = response.data;
    const $ = cheerio.load(html);
    
    // Typical GFG profile classes (subject to change, so use try-catch and defaults)
    // Coding Score: Often found in a div with "score_card_value" or similar
    
    let codingScore = 0;
    let problemsSolved = 0;
    
    // GFG UI is notoriously changeable. We look for text that says "Coding Score" and get its value.
    const scoreCards = $('.score_card_value');
    if (scoreCards.length > 0) {
        // usually first is coding score, second is problems solved
        codingScore = parseInt($(scoreCards[0]).text().trim(), 10) || 0;
        if (scoreCards.length > 1) {
             problemsSolved = parseInt($(scoreCards[1]).text().trim(), 10) || 0;
        }
    } else {
        // Fallback parsing logic
        $('div.scoreCard_head_card_left--score__mCqEn').each((i, el) => {
            const val = parseInt($(el).text().trim(), 10);
            if (!isNaN(val)) {
                if (i === 0) codingScore = val;
                if (i === 1) problemsSolved = val;
            }
        });
    }

    return {
      success: true,
      data: {
        rating: codingScore,
        problemsSolved: problemsSolved,
      }
    };
  } catch (error) {
    // A 404 from axios means the user profile doesn't exist or is private
    if (error.response && error.response.status === 404) {
        return { success: false, error: "User not found or private profile" };
    }
    return {
      success: false,
      error: error.message
    };
  }
}

module.exports = fetchGfgStats;
