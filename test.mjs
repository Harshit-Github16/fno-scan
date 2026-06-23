import YahooFinance from 'yahoo-finance2';
const yahooFinance = new YahooFinance();

async function test() {
  try {
    const data = await yahooFinance.chart('GIFTNIFTY.NS', { period1: '2025-01-01', interval: '1d' });
    console.log('GIFTNIFTY.NS:', data.quotes.slice(-1));
  } catch(e) {
    console.error('Error GIFTNIFTY.NS:', e.message);
  }
}
test();
