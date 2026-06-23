'use server';

import axios from 'axios';
import apiClient from '@/lib/api';
import { fetchOptionChain } from '@/lib/nse';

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

export async function getLiveFiiDiiData() {
  try {
    const res = await apiClient.get('https://www.nseindia.com/api/fii-dii');
    if (res.success && res.data) {
      return { success: true, data: res.data };
    }
    return { success: false, error: 'Empty or invalid response from NSE' };
  } catch (error) {
    return { success: false, error: error.message };
  }
}
