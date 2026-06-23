const yahooFinance = require('yahoo-finance2').default;

async function test() {
  try {
    const data = await yahooFinance.chart('^GIFTNIFTY', { period1: '2026-06-01', interval: '1d' });
    console.log('^GIFTNIFTY:', data.quotes.slice(-3));
  } catch(e) {
    console.error('Error ^GIFTNIFTY:', e.message);
  }
  
  try {
    const data2 = await yahooFinance.chart('GIFTNIFTY.NS', { period1: '2026-06-01', interval: '1d' });
    console.log('GIFTNIFTY.NS:', data2.quotes.slice(-3));
  } catch(e) {
    console.error('Error GIFTNIFTY.NS:', e.message);
  }
}

test();
