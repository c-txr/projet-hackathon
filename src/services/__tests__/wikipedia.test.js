import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import {
  fetchWikipediaSummary,
  clearWikipediaCache,
  WikipediaApiError,
} from '../wikipedia';

describe('wikipedia service', () => {
  const originalFetch = globalThis.fetch;

  beforeEach(() => {
    clearWikipediaCache();
  });

  afterEach(() => {
    globalThis.fetch = originalFetch;
    vi.restoreAllMocks();
  });

  it('fetches and normalizes a Wikipedia summary', async () => {
    const mockFetch = vi.fn().mockResolvedValue({
      ok: true,
      status: 200,
      json: async () => ({
        title: 'Système solaire',
        description: 'Système planétaire',
        extract: 'Le Système solaire est le système planétaire du Soleil.',
        thumbnail: {
          source: 'https://upload.wikimedia.org/solar.jpg',
          width: 320,
          height: 200,
        },
        content_urls: {
          desktop: {
            page: 'https://fr.wikipedia.org/wiki/Syst%C3%A8me_solaire',
          },
        },
      }),
    });
    globalThis.fetch = mockFetch;

    const result = await fetchWikipediaSummary('Système_solaire');

    expect(mockFetch).toHaveBeenCalledTimes(1);
    expect(mockFetch).toHaveBeenCalledWith(
      'https://fr.wikipedia.org/api/rest_v1/page/summary/Syst%C3%A8me_solaire',
      expect.objectContaining({
        headers: { Accept: 'application/json' },
      })
    );
    expect(result).toEqual({
      title: 'Système solaire',
      description: 'Système planétaire',
      extract: 'Le Système solaire est le système planétaire du Soleil.',
      thumbnail: {
        source: 'https://upload.wikimedia.org/solar.jpg',
        width: 320,
        height: 200,
      },
      pageUrl: 'https://fr.wikipedia.org/wiki/Syst%C3%A8me_solaire',
    });
  });

  it('returns cached results on subsequent calls without calling fetch again', async () => {
    const mockFetch = vi.fn().mockResolvedValue({
      ok: true,
      status: 200,
      json: async () => ({
        title: 'Période Tudor',
        extract: 'Résumé Tudor.',
      }),
    });
    globalThis.fetch = mockFetch;

    const first = await fetchWikipediaSummary('Période_Tudor');
    const second = await fetchWikipediaSummary('Période_Tudor');

    expect(mockFetch).toHaveBeenCalledTimes(1);
    expect(second).toEqual(first);

    await fetchWikipediaSummary('Période_Tudor', { bypassCache: true });
    expect(mockFetch).toHaveBeenCalledTimes(2);
  });

  it('throws WikipediaApiError on HTTP error responses', async () => {
    globalThis.fetch = vi.fn().mockResolvedValue({
      ok: false,
      status: 404,
    });

    await expect(fetchWikipediaSummary('Article_Inexistant')).rejects.toThrow(
      WikipediaApiError
    );

    try {
      await fetchWikipediaSummary('Article_Inexistant');
    } catch (error) {
      expect(error).toBeInstanceOf(WikipediaApiError);
      expect(error.code).toBe('HTTP_ERROR');
      expect(error.status).toBe(404);
    }
  });

  it('throws WikipediaApiError on network failures', async () => {
    globalThis.fetch = vi.fn().mockRejectedValue(new TypeError('Failed to fetch'));

    await expect(fetchWikipediaSummary('Léonard_de_Vinci')).rejects.toMatchObject({
      name: 'WikipediaApiError',
      code: 'NETWORK_ERROR',
    });
  });

  it('propagates AbortError when cancelled via AbortController', async () => {
    const abortError = new DOMException('The operation was aborted.', 'AbortError');
    const mockFetch = vi.fn().mockImplementation((_url, { signal }) => {
      return new Promise((_resolve, reject) => {
        if (signal?.aborted) {
          reject(abortError);
          return;
        }
        signal?.addEventListener('abort', () => reject(abortError));
      });
    });
    globalThis.fetch = mockFetch;

    const controller = new AbortController();
    const promise = fetchWikipediaSummary('Léonard_de_Vinci', {
      signal: controller.signal,
    });
    controller.abort();

    await expect(promise).rejects.toMatchObject({ name: 'AbortError' });
  });
});
