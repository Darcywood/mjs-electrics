import { NextResponse } from 'next/server';
import { getFirecrawlClient } from '@/lib/firecrawl';

export async function GET() {
  try {
    const client = getFirecrawlClient();
    const result = await client.scrapeUrl('https://victoriansportsgroup.com.au/about/');
    
    return NextResponse.json(result);
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    );
  }
}
