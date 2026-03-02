import FirecrawlApp from 'firecrawl';

// Initialize Firecrawl with API key from environment variables
export function getFirecrawlClient() {
  const apiKey = process.env.FIRECRAWL_API_KEY;
  
  if (!apiKey) {
    throw new Error('FIRECRAWL_API_KEY is not set in environment variables');
  }
  
  return new FirecrawlApp({ apiKey });
}
