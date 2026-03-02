import { getFirecrawlClient } from '../lib/firecrawl';

async function crawlAboutPages() {
  const client = getFirecrawlClient();

  try {
    console.log('Crawling Bewired about page...');
    const bewiredResult = await client.scrapeUrl('https://bewired.com.au/about');
    console.log('\n=== BEWIRED ABOUT PAGE ===');
    console.log(JSON.stringify(bewiredResult, null, 2));

    // Try common MJS Electrics URLs
    const mjsUrls = [
      'https://mjselectrics.com.au/about',
      'https://www.mjselectrics.com.au/about',
      'https://mjselectrics.com/about',
      'https://www.mjselectrics.com/about',
    ];

    for (const url of mjsUrls) {
      try {
        console.log(`\nTrying ${url}...`);
        const mjsResult = await client.scrapeUrl(url);
        console.log(`\n=== MJS ELECTRICS ABOUT PAGE (${url}) ===`);
        console.log(JSON.stringify(mjsResult, null, 2));
        break;
      } catch (error: any) {
        console.log(`Failed to crawl ${url}: ${error.message}`);
      }
    }
  } catch (error: any) {
    console.error('Error crawling pages:', error.message);
  }
}

crawlAboutPages();
