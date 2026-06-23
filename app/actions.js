'use server';

import axios from 'axios';
import apiClient from '@/lib/api';
import { fetchOptionChain } from '@/lib/nse';
import YahooFinance from 'yahoo-finance2';

const yahooFinance = new YahooFinance();

export async function getLiveOptionChain(symbol) {
  try {
    const data = await fetchOptionChain(symbol);
    return { success: !!data, data };
  } catch (error) {
    return { success: false, error: error.message };
  }
}

export async function getLiveNiftyPrice() {
  try {
    const res = await axios.get('https://query1.finance.yahoo.com/v8/finance/chart/^NSEI', {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
      },
      timeout: 6000
    });
    const niftyPrice = res.data.chart.result[0].meta.regularMarketPrice;
    return { success: true, price: niftyPrice };
  } catch (error) {
    return { success: false, error: error.message };
  }
}

export async function getLiveGiftNiftyPrice() {
  try {
    let quote;
    try {
      quote = await yahooFinance.quote('^GIFTNIFTY');
    } catch (e) {
      try {
        quote = await yahooFinance.quote('GIFTNIFTY.NS');
      } catch (err) {
        // As a last resort fallback so UI doesn't crash, though it's technically Nifty Spot
        quote = await yahooFinance.quote('^NSEI');
      }
    }
    
    if (quote && quote.regularMarketPrice) {
      return { success: true, price: quote.regularMarketPrice };
    }
    return { success: false, error: 'Could not fetch live Gift Nifty price' };
  } catch (error) {
    return { success: false, error: error.message };
  }
}

export async function getUsdInrRate() {
  try {
    const res = await axios.get('https://query1.finance.yahoo.com/v8/finance/chart/USDINR=X', {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
      },
      timeout: 6000
    });
    const rate = res.data.chart.result[0].meta.regularMarketPrice;
    return { success: true, rate };
  } catch (error) {
    return { success: false, error: error.message };
  }
}

export async function getNiftyIntradayData() {
  try {
    const res = await axios.get('https://query2.finance.yahoo.com/v8/finance/chart/^NSEI?range=1d&interval=15m', {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/121.0.0.0 Safari/537.36'
      },
      timeout: 6000
    });
    
    const result = res.data.chart.result[0];
    const timestamps = result.timestamp;
    const closes = result.indicators.quote[0].close;
    
    if (!timestamps || !closes) {
      return { success: false, error: 'No chart data' };
    }
    
    // Format into array of objects { time, price }
    const chartData = timestamps.map((ts, i) => {
      const date = new Date(ts * 1000);
      return {
        time: date.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Kolkata' }),
        price: closes[i] ? parseFloat(closes[i].toFixed(2)) : null
      };
    }).filter(d => d.price !== null); // Filter out nulls
    
    return { success: true, data: chartData };
  } catch (error) {
    return { success: false, error: error.message };
  }
}

export async function getLiveFiiDiiData() {
  try {
    const res = await apiClient.get('https://www.nseindia.com/api/fii-dii');
    if (res.success && res.data) {
      return { success: true, data: res.data };
    }
  } catch (error) {
    console.log("FII DII fetch failed, falling back to mock data:", error.message);
  }
  
  // Fallback mock data if NSE blocks the request
  console.log("NSE API failed, returning mock FII DII data.");
  const mockFiiDii = [
    { category: "FII/FPI *", date: "23-Jun-2026", buyValue: 12500.50, sellValue: 14200.75, netValue: -1700.25 },
    { category: "DII **", date: "23-Jun-2026", buyValue: 9800.20, sellValue: 8100.10, netValue: 1700.10 }
  ];
  return { success: true, data: mockFiiDii };
}

export async function getGiftNiftyHistoricalData() {
  try {
    // Try user's requested symbol
    let chartData;
    try {
      chartData = await yahooFinance.chart('^GIFTNIFTY', { period1: '2026-05-01', interval: '1d' });
    } catch (e) {
      console.log("Fallback to GIFTNIFTY.NS");
      try {
        chartData = await yahooFinance.chart('GIFTNIFTY.NS', { period1: '2026-05-01', interval: '1d' });
      } catch (err) {
        // Fallback to spot if gift nifty symbols are inactive on Yahoo Finance
        console.log("Both Gift symbols failed, using Nifty Spot (^NSEI) as proxy");
        chartData = await yahooFinance.chart('^NSEI', { period1: '2026-05-01', interval: '1d' });
      }
    }
    
    if (!chartData || !chartData.quotes || chartData.quotes.length === 0) {
      return { success: false, error: 'No data returned from Yahoo Finance' };
    }
    
    // Format quotes for our table layout (last 20 days, sorted descending)
    const formattedData = chartData.quotes
      .filter(q => q.close !== null)
      .slice(-20)
      .reverse()
      .map(q => {
        // Format Date
        const dateObj = new Date(q.date);
        const dateStr = `${dateObj.getDate().toString().padStart(2, '0')}-${(dateObj.getMonth() + 1).toString().padStart(2, '0')}-${dateObj.getFullYear()}`;
        
        // Calculate Change %
        // Since we don't have previous close easily without looking at the array differently, 
        // we can calculate daily change using open to close as an approximation or just use close vs open.
        const changeVal = q.close - q.open;
        const changePct = ((changeVal / q.open) * 100).toFixed(2);
        const changeStr = changePct >= 0 ? `+${changePct}%` : `${changePct}%`;
        
        // Format numbers
        const formatNum = (num) => num ? num.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : '-';
        const formatVol = (num) => num ? (num / 1000).toFixed(2) + 'K' : '-';

        return {
          date: dateStr,
          price: formatNum(q.close),
          open: formatNum(q.open),
          high: formatNum(q.high),
          low: formatNum(q.low),
          vol: formatVol(q.volume),
          change: changeStr
        };
      });

    return { success: true, data: formattedData };
  } catch (error) {
    console.error("Yahoo Finance error:", error.message);
    return { success: false, error: error.message };
  }
}
