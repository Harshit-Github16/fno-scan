/**
 * Centralized API Client Wrapper for F&O Scan
 * Implements standardized GET, POST, PUT, DELETE methods with header/cookie rotation.
 * Specially tuned to fetch NSE data without getting rate-limited or blocked.
 */

import axios from 'axios';

// Cached session cookies for NSE
let nseCookies = '';
let cookiesExpiry = 0;

const DEFAULT_HEADERS = {
  'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
  'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8',
  'Accept-Language': 'en-US,en;q=0.9,hi;q=0.8',
  'Accept-Encoding': 'gzip, deflate',
  'Connection': 'keep-alive',
  'sec-ch-ua': '"Not A(Brand";v="8", "Chromium";v="120", "Google Chrome";v="120"',
  'sec-ch-ua-mobile': '?0',
  'sec-ch-ua-platform': '"macOS"',
  'sec-fetch-dest': 'document',
  'sec-fetch-mode': 'navigate',
  'sec-fetch-site': 'none',
  'sec-fetch-user': '?1',
  'upgrade-insecure-requests': '1',
};

/**
 * Dynamically fetches and refreshes cookies from the main NSE website.
 * This is crucial because NSE API returns 401/403 unauthorized without active session cookies.
 */
async function refreshNseSession() {
  const now = Date.now();
  // Cache cookies for 5 minutes
  if (nseCookies && now < cookiesExpiry) {
    return nseCookies;
  }

  try {
    console.log('Initiating fresh NSE session and fetching cookies...');
    const response = await axios.get('https://www.nseindia.com/', {
      headers: DEFAULT_HEADERS,
      timeout: 10000,
    });

    const cookies = response.headers['set-cookie'];
    if (cookies) {
      nseCookies = cookies.map(c => c.split(';')[0]).join('; ');
      cookiesExpiry = now + 5 * 60 * 1000; // 5 minutes cache
      console.log('Successfully refreshed and cached NSE cookies.');
    }
    return nseCookies;
  } catch (error) {
    console.error('Failed to initialize NSE session cookies:', error.message);
    // Return cached cookies if available, or empty string
    return nseCookies || '';
  }
}

/**
 * Base request function
 */
async function request(method, url, data = null, options = {}) {
  const isNseUrl = url.includes('nseindia.com');
  const headers = { ...DEFAULT_HEADERS, ...options.headers };

  if (isNseUrl) {
    const cookies = await refreshNseSession();
    if (cookies) {
      headers['Cookie'] = cookies;
      headers['Referer'] = 'https://www.nseindia.com/market-data/option-chain';
    }
  }

  const config = {
    method,
    url,
    headers,
    timeout: options.timeout || 15000,
    ...options,
  };

  if (data) {
    if (method.toUpperCase() === 'GET') {
      config.params = data;
    } else {
      config.data = data;
    }
  }

  try {
    const response = await axios(config);
    return {
      success: true,
      data: response.data,
      status: response.status,
    };
  } catch (error) {
    let errorDetail = error.response?.data || error.message;
    if (typeof errorDetail === 'string' && errorDetail.includes('<html')) {
      const titleMatch = errorDetail.match(/<title>([\s\S]*?)<\/title>/i);
      const title = titleMatch ? titleMatch[1].trim() : 'HTML Response';
      errorDetail = `Blocked / Shield page: ${title}`;
    }
    console.error(`API Client Error [${method}] on ${url}:`, errorDetail);
    return {
      success: false,
      error: errorDetail,
      status: error.response?.status || 500,
    };
  }
}

// Centeralized API client methods
const apiClient = {
  get: (url, params = {}, options = {}) => request('GET', url, params, options),
  post: (url, data = {}, options = {}) => request('POST', url, data, options),
  put: (url, data = {}, options = {}) => request('PUT', url, data, options),
  delete: (url, data = {}, options = {}) => request('DELETE', url, data, options),
};

export default apiClient;

