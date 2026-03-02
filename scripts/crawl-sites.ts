import FirecrawlApp from 'firecrawl';

async function crawlSites() {
  const apiKey = process.env.FIRECRAWL_API_KEY;
  
  if (!apiKey) {
    throw new Error('FIRECRAWL_API_KEY is not set in environment variables');
  }
  
  const app = new FirecrawlApp({ apiKey });
  
  console.log('Crawling bewired.com.au...');
  const bewired = await app.scrapeUrl('https://bewired.com.au/', {
    formats: ['markdown', 'html'],
  });
  
  console.log('Crawling vastelectrical.com...');
  const vast = await app.scrapeUrl('https://www.vastelectrical.com', {
    formats: ['markdown', 'html'],
  });
  
  return { bewired, vast };
}

crawlSites().then((results) => {
  console.log('Bewired:', JSON.stringify(results.bewired, null, 2));
  console.log('\n\nVast:', JSON.stringify(results.vast, null, 2));
}).catch(console.error);
