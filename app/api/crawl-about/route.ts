import { NextResponse } from 'next/server';
import { getFirecrawlClient } from '@/lib/firecrawl';

export async function GET() {
  try {
    const client = getFirecrawlClient();
    
    // Crawl Bewired about page
    const bewiredResult = await client.scrapeUrl('https://bewired.com.au/about');
    
    // Try to find MJS Electrics website - you may need to provide the URL
    let mjsResult = null;
    const mjsUrls = [
      'https://mjselectrics.com.au/about',
      'https://www.mjselectrics.com.au/about',
    ];
    
    for (const url of mjsUrls) {
      try {
        mjsResult = await client.scrapeUrl(url);
        break;
      } catch (error) {
        // Continue to next URL
      }
    }
    
    return NextResponse.json({
      bewired: bewiredResult,
      mjs: mjsResult,
    });
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    );
  }
}
