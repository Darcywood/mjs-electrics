import { NextRequest, NextResponse } from 'next/server';
import { getFirecrawlClient } from '@/lib/firecrawl';

export async function POST(request: NextRequest) {
  try {
    const { url } = await request.json();
    
    if (!url) {
      return NextResponse.json(
        { error: 'URL is required' },
        { status: 400 }
      );
    }

    const app = getFirecrawlClient();
    
    // Example: Scrape a URL
    const scrapeResult = await app.scrapeUrl(url, {
      formats: ['markdown', 'html'],
    });

    return NextResponse.json({ success: true, data: scrapeResult });
  } catch (error) {
    console.error('Firecrawl error:', error);
    return NextResponse.json(
      { error: 'Failed to scrape URL', details: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    );
  }
}
