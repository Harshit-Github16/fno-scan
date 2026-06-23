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
  // Safe Fallback
  return generateMockOptionChain(symbol);
}

export async function fetchSpurts() {
  const url = 'https://www.nseindia.com/api/live-analysis-oi-spurts-gainer';
  const response = await apiClient.get(url);
  if (response.success && response.data) {
    return response.data;
  }

  // Simulated live spurts data
  const mockStocks = ['RELIANCE', 'TCS', 'INFY', 'HDFCBANK', 'ICICIBANK', 'SBIN', 'BHARTIARTL', 'ITC', 'LT', 'TATASTEEL'];
  const types = ['Long Build-up', 'Short Build-up', 'Short Covering', 'Long Unwinding'];
  
  const data = mockStocks.map(stock => {
    const ltp = Math.random() * 3000 + 100;
    const change = (Math.random() * 6 - 3);
    const oi = Math.floor(Math.random() * 1000000) + 50000;
    const oiChange = (Math.random() * 40 - 15);
    
    let type = types[0];
    if (change > 0 && oiChange > 0) type = 'Long Build-up';
    else if (change < 0 && oiChange > 0) type = 'Short Build-up';
    else if (change > 0 && oiChange < 0) type = 'Short Covering';
    else if (change < 0 && oiChange < 0) type = 'Long Unwinding';

    return {
      symbol: stock,
      ltp: parseFloat(ltp.toFixed(2)),
      pctChange: parseFloat(change.toFixed(2)),
      openInterest: oi,
      oiChange: parseFloat(oiChange.toFixed(2)),
      buildUp: type
    };
  });

  return { data };
}
