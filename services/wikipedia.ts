
import { WikiData } from '../types';
import { Language } from '../translations';

/**
 * Fetches a short summary of a Wikipedia page.
 * Uses the REST API for clean extracts and images.
 */
export const fetchWikiSummary = async (title: string, lang: Language = 'en'): Promise<WikiData | null> => {
  try {
    const response = await fetch(
      `https://${lang}.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(title)}`
    );
    if (!response.ok) return null;
    return await response.json();
  } catch (error) {
    console.error(`Error fetching Wikipedia data for ${title}:`, error);
    return null;
  }
};
