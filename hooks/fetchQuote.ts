import axios from 'axios';

const API_KEY = 'ozzCFItLvy9EKGEJh+dDYQ==TuyyhPjfM70LRNIv';
const BASE_URL = 'https://api.api-ninjas.com/v1/quotes?category=';

const getInspirationalQuote = async () => {
  try {
    const response = await axios.get(`${BASE_URL}inspirational`, {
      headers: {
        'X-Api-Key': API_KEY
      }
    });
    
    if (response.data && response.data.length > 0) {
      return response.data[0];
    } else {
      throw new Error("No quotes found");
    }
  } catch (error) {
    console.error("Error fetching quote", error);
    throw error;
  }
};

getInspirationalQuote()
  .then(quote => {
    console.log(`Quote: "${quote.quote}"`);
    console.log(`Author: ${quote.author}`);
  })
  .catch(error => {
    console.error('Error:', error.message);
  });
