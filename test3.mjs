import YahooFinance from 'yahoo-finance2';
const yahooFinance = new YahooFinance();

async function search() {
  try {
    const results = await yahooFinance.search('NIFTY 50');
    console.log(results.quotes.slice(0, 10).map(q => q.symbol));
  } catch (e) {
    console.log("Search error:", e.message);
  }
}
search();
