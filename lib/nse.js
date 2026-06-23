import apiClient from './api';

// Cache for NSE calls
const cache = new Map();

function generateMockOptionChain(symbol) {
  const isNifty = symbol === 'NIFTY';
  const spotPrice = isNifty ? 24350.75 : 52480.50;
  const step = isNifty ? 50 : 100;
  const baseStrike = Math.round(spotPrice / step) * step;

  const data = [];
  for (let i = -10; i <= 10; i++) {
    const strike = baseStrike + i * step;
    const isITM_Call = strike < spotPrice;
    const isITM_Put = strike > spotPrice;

    data.push({
      strikePrice: strike,
      CE: {
        openInterest: Math.floor(Math.random() * 50000) + 5000,
        changeinOpenInterest: Math.floor(Math.random() * 15000) - 5000,
        totalTradedVolume: Math.floor(Math.random() * 80000) + 10000,
        impliedVolatility: parseFloat((Math.random() * 5 + 10).toFixed(2)),
        lastPrice: parseFloat((isITM_Call ? (spotPrice - strike) + Math.random() * 30 + 10 : Math.random() * 40 + 5).toFixed(2)),
      },
      PE: {
        openInterest: Math.floor(Math.random() * 50000) + 5000,
        changeinOpenInterest: Math.floor(Math.random() * 15000) - 5000,
        totalTradedVolume: Math.floor(Math.random() * 80000) + 10000,
        impliedVolatility: parseFloat((Math.random() * 5 + 10).toFixed(2)),
        lastPrice: parseFloat((isITM_Put ? (strike - spotPrice) + Math.random() * 30 + 10 : Math.random() * 40 + 5).toFixed(2)),
      }
    });
  }

  return {
    records: {
      data,
      underlyingValue: spotPrice,
      timestamp: new Date().toLocaleTimeString(),
      expiryDates: ['25-Jun-2026', '02-Jul-2026', '30-Jul-2026'],
    }
  };
}

export async function fetchOptionChain(symbol = 'NIFTY') {
  const url = `https://www.nseindia.com/api/option-chain-indices?symbol=${symbol}`;
  const response = await apiClient.get(url);
  if (response.success && response.data) {
    return response.data;
  }
  console.log("NSE API failed, falling back to mock Option Chain data.");
  return generateMockOptionChain(symbol);
}

export async function fetchSpurts() {
  const url = 'https://www.nseindia.com/api/live-analysis-oi-spurts-gainer';
  const response = await apiClient.get(url);
  if (response.success && response.data) {
    return response.data;
  }
  return null;
}
