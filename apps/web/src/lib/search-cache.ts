import type { SiteLocale } from "../i18n/locales.ts";
import type { SearchGroup } from "./search-index.ts";

export type SearchGroupsFetcher = (
  locale: SiteLocale,
  signal: AbortSignal
) => Promise<SearchGroup[]>;

export interface LocaleSearchCache {
  getCached: (locale: SiteLocale) => SearchGroup[] | null;
  load: (locale: SiteLocale) => Promise<SearchGroup[] | null>;
  clear: () => void;
}

interface PendingRequest {
  locale: SiteLocale;
  seq: number;
  controller: AbortController;
  promise: Promise<SearchGroup[] | null>;
}

export const createLocaleSearchCache = (
  fetcher: SearchGroupsFetcher
): LocaleSearchCache => {
  const cache = new Map<SiteLocale, SearchGroup[]>();
  let activePending: PendingRequest | null = null;
  let latestSeq = 0;

  const abortActive = () => {
    if (activePending !== null) {
      activePending.controller.abort();
      activePending = null;
    }
  };

  return {
    getCached: (locale) => cache.get(locale) ?? null,
    load: async (locale) => {
      const cached = cache.get(locale);

      if (cached !== undefined) {
        latestSeq += 1;
        abortActive();

        return cached;
      }

      if (activePending !== null && activePending.locale === locale) {
        return await activePending.promise;
      }

      abortActive();
      latestSeq += 1;

      const requestSeq = latestSeq;
      const controller = new AbortController();

      const promise = (async (): Promise<SearchGroup[] | null> => {
        try {
          const data = await fetcher(locale, controller.signal);

          if (controller.signal.aborted || requestSeq !== latestSeq) {
            return null;
          }

          cache.set(locale, data);

          if (activePending?.seq === requestSeq) {
            activePending = null;
          }

          return data;
        } catch (error) {
          if (activePending?.seq === requestSeq) {
            activePending = null;
          }

          if (controller.signal.aborted || requestSeq !== latestSeq) {
            return null;
          }

          throw error;
        }
      })();

      activePending = {
        locale,
        seq: requestSeq,
        controller,
        promise,
      };

      return await promise;
    },
    clear: () => {
      latestSeq += 1;
      abortActive();
      cache.clear();
    },
  };
};
