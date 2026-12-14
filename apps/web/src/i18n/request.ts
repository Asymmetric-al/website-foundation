import type { AbstractIntlMessages } from "next-intl";
import { hasLocale } from "next-intl";
import { getRequestConfig } from "next-intl/server";
import { notFound } from "next/navigation";
import * as rootParams from "next/root-params";

import type { SiteLocale } from "./locales";
import { routing } from "./routing";

type MessageLoader = () => Promise<{ default: AbstractIntlMessages }>;

const messageLoaders: Record<SiteLocale, MessageLoader> = {
  en: async () => await import("../../messages/en.json"),
  zh: async () => await import("../../messages/zh.json"),
  de: async () => await import("../../messages/de.json"),
  fr: async () => await import("../../messages/fr.json"),
  es: async () => await import("../../messages/es.json"),
  da: async () => await import("../../messages/da.json"),
  sv: async () => await import("../../messages/sv.json"),
  fi: async () => await import("../../messages/fi.json"),
  pt: async () => await import("../../messages/pt.json"),
  ru: async () => await import("../../messages/ru.json"),
  ar: async () => await import("../../messages/ar.json"),
};

export default getRequestConfig(async ({ locale: explicitLocale }) => {
  let resolvedLocale: SiteLocale;

  if (hasLocale(routing.locales, explicitLocale)) {
    resolvedLocale = explicitLocale;
  } else {
    const paramValue = await rootParams.locale();

    if (!hasLocale(routing.locales, paramValue)) {
      notFound();
    }

    resolvedLocale = paramValue;
  }

  const messagesModule = await messageLoaders[resolvedLocale]();

  return {
    locale: resolvedLocale,
    messages: messagesModule.default,
  };
});
