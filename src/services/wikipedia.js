const WIKIPEDIA_SUMMARY_ENDPOINT =
  'https://fr.wikipedia.org/api/rest_v1/page/summary/';
const WIKIPEDIA_ARTICLE_BASE = 'https://fr.wikipedia.org/wiki/';

const summaryCache = new Map();

export class WikipediaApiError extends Error {
  constructor(message, { code = 'UNKNOWN_ERROR', status = null } = {}) {
    super(message);
    this.name = 'WikipediaApiError';
    this.code = code;
    this.status = status;
  }
}

export function getWikipediaArticleUrl(wikiTitle) {
  return `${WIKIPEDIA_ARTICLE_BASE}${encodeURIComponent(wikiTitle || '')}`;
}

export function clearWikipediaCache() {
  summaryCache.clear();
}

export async function fetchWikipediaSummary(
  wikiTitle,
  { signal, bypassCache = false } = {}
) {
  if (!wikiTitle || typeof wikiTitle !== 'string') {
    throw new WikipediaApiError("Titre d'article Wikipédia invalide.", {
      code: 'INVALID_TITLE',
    });
  }

  const normalizedKey = wikiTitle.trim();
  if (!bypassCache && summaryCache.has(normalizedKey)) {
    return summaryCache.get(normalizedKey);
  }

  let response;
  try {
    response = await fetch(
      `${WIKIPEDIA_SUMMARY_ENDPOINT}${encodeURIComponent(normalizedKey)}`,
      {
        signal,
        headers: {
          Accept: 'application/json',
        },
      }
    );
  } catch (error) {
    if (error?.name === 'AbortError') {
      throw error;
    }
    throw new WikipediaApiError(
      'Impossible de contacter Wikipédia. Vérifie ta connexion puis réessaie.',
      { code: 'NETWORK_ERROR' }
    );
  }

  if (!response.ok) {
    throw new WikipediaApiError(
      response.status === 404
        ? "L'article Wikipédia demandé est introuvable."
        : `Erreur Wikipédia (HTTP ${response.status}).`,
      {
        code: 'HTTP_ERROR',
        status: response.status,
      }
    );
  }

  const raw = await response.json();
  const normalized = {
    title: raw.title || normalizedKey.replace(/_/g, ' '),
    description: raw.description || '',
    extract: raw.extract || '',
    thumbnail: raw.thumbnail?.source
      ? {
          source: raw.thumbnail.source,
          width: raw.thumbnail.width,
          height: raw.thumbnail.height,
        }
      : null,
    pageUrl:
      raw.content_urls?.desktop?.page || getWikipediaArticleUrl(normalizedKey),
  };

  summaryCache.set(normalizedKey, normalized);
  return normalized;
}
