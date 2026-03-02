import { getFirecrawlClient } from '../lib/firecrawl';

async function crawlBewiredHomepage() {
  const client = getFirecrawlClient();

  try {
    console.log('Crawling Bewired homepage...');
    const result = await client.scrapeUrl('https://bewired.com.au/');
    console.log('\n=== BEWIRED HOMEPAGE ===');
    console.log(JSON.stringify(result, null, 2));
    
    // Save to file
    const fs = require('fs');
    fs.writeFileSync(
      'bewired-homepage-analysis.json',
      JSON.stringify(result, null, 2)
    );
    console.log('\nSaved to bewired-homepage-analysis.json');
  } catch (error: any) {
    console.error('Error crawling page:', error.message);
  }
}

crawlBewiredHomepage();
