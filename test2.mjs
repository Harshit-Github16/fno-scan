import YahooFinance from 'yahoo-finance2';
const yahooFinance = new YahooFinance();

async function test() {
  try {
    const q1 = await yahooFinance.quote('^GIFTNIFTY');
    console.log('^GIFTNIFTY quote:', q1.regularMarketPrice);
  } catch(e) {
    console.log('^GIFTNIFTY error:', e.message);
  }
  
  try {
    const q2 = await yahooFinance.quote('GIFTNIFTY.NS');
    console.log('GIFTNIFTY.NS quote:', q2.regularMarketPrice);
  } catch(e) {
    console.log('GIFTNIFTY.NS error:', e.message);
  }

  try {
    const q3 = await yahooFinance.quote('^NSEI');
    console.log('^NSEI quote:', q3.regularMarketPrice);
  } catch(e) {
    console.log('^NSEI error:', e.message);
  }
}

test();
