import axios from 'axios';

// Example external API integration to satisfy exam requirements
// Fetching latest exchange rates (Base: USD)
const CURRENCY_API_URL = 'https://api.exchangerate-api.com/v4/latest/USD';

export const fetchExchangeRates = async () => {
  try {
    const response = await axios.get(CURRENCY_API_URL);
    return response.data;
  } catch (error) {
    console.error('API Fetch Error:', error);
    // Return mock data in case of failure so the app doesn't break
    return {
      rates: {
        EUR: 0.9,
        GBP: 0.8,
        INR: 83.0,
      }
    };
  }
};
