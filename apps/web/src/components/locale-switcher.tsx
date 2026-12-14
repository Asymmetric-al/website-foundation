"use client";

import { ArrowUpRight, Check, Globe } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import NextLink, { useLinkStatus } from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import type { ReactNode } from "react";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  getLocaleConfig,
  isSiteLocale,
  siteLocales,
  toLocalePath,
} from "@/i18n/locales";
import type { SiteLocale } from "@/i18n/locales";
import { usePathname } from "@/i18n/navigation";
import { buildSwitchLocaleTarget } from "@/lib/i18n/switch-url";

interface LocaleSwitcherBaseProps {
  availableLocales?: readonly SiteLocale[];
  onNavigate?: () => void;
}

const useCurrentLocale = (): SiteLocale => {
  const rawLocale = useLocale();

  return isSiteLocale(rawLocale) ? rawLocale : "en";
};

const LocalePendingHint = () => {
  const { pending } = useLinkStatus();

  return (
    <span
      aria-hidden="true"
      className="locale-pending-dot"
      data-pending={pending ? "true" : undefined}
    />
  );
};

const LocaleSwitcherDialog = ({
  availableLocales,
  onNavigate,
  trigger,
}: LocaleSwitcherBaseProps & { trigger: ReactNode }) => {
  const currentLocale = useCurrentLocale();
  const t = useTranslations("LocaleSwitcher");
  const pathname = usePathname();
  const searchParams = useSearchParams();
  // The dialog belongs to the route it was opened on: a completed locale or
  // path change closes it without an effect-driven state update.
  const routeKey = `${currentLocale}:${pathname}`;
  const [openRouteKey, setOpenRouteKey] = useState<string | null>(null);
  const [hash, setHash] = useState("");
  const open = openRouteKey === routeKey;

  const setOpen = (nextOpen: boolean) => {
    setOpenRouteKey(nextOpen ? routeKey : null);
  };

  const handleOpenChange = (nextOpen: boolean) => {
    if (nextOpen && typeof window !== "undefined") {
      setHash(window.location.hash);
    }

    setOpen(nextOpen);
  };

  return (
    <Dialog onOpenChange={handleOpenChange} open={open}>
      {trigger}
      <DialogContent className="locale-switcher-dialog">
        <DialogHeader>
          <DialogTitle>{t("dialogTitle")}</DialogTitle>
          <DialogDescription>{t("dialogDescription")}</DialogDescription>
        </DialogHeader>
        <ul className="locale-list">
          {siteLocales.map((code) => {
            const config = getLocaleConfig(code);
            const isCurrent = code === currentLocale;

            const target = buildSwitchLocaleTarget({
              pathname,
              searchParams,
              hash,
              targetLocale: code,
              availableLocales,
            });

            const localizedHref = toLocalePath(target.href, target.locale);

            return (
              <li key={code}>
                <NextLink
                  aria-current={isCurrent ? "true" : undefined}
                  className="locale-option"
                  data-current={isCurrent ? "true" : undefined}
                  data-unavailable={target.available ? undefined : "true"}
                  href={localizedHref}
                  hrefLang={config.hreflang}
                  onNavigate={() => {
                    if (isCurrent) {
                      setOpen(false);
                    }

                    onNavigate?.();
                  }}
                  prefetch={false}
                >
                  <span className="flex flex-col gap-0.5">
                    <span
                      className="font-medium"
                      dir={config.dir}
                      lang={config.bcp47}
                    >
                      {config.nativeLabel}
                    </span>
                    {!target.available && (
                      <span className="text-muted-foreground text-xs">
                        {t("unavailable")} ·{" "}
                        {t("unavailableHint", { language: config.nativeLabel })}
                      </span>
                    )}
                  </span>
                  <span className="locale-option-tail">
                    {!isCurrent && <LocalePendingHint />}
                    {isCurrent && (
                      <span className="locale-badge">
                        <Check aria-hidden="true" size={15} />
                        {t("current")}
                      </span>
                    )}
                    {!isCurrent && !target.available && (
                      <ArrowUpRight
                        aria-hidden="true"
                        className="text-muted-foreground shrink-0"
                        data-mirror=""
                        size={15}
                      />
                    )}
                  </span>
                </NextLink>
              </li>
            );
          })}
        </ul>
        <p className="text-muted-foreground text-xs">
          {t("englishDefaultNote")}
        </p>
      </DialogContent>
    </Dialog>
  );
};

export const HeaderLocaleSwitcher = ({
  availableLocales,
  onNavigate,
}: LocaleSwitcherBaseProps) => {
  const currentConfig = getLocaleConfig(useCurrentLocale());
  const t = useTranslations("LocaleSwitcher");
  const triggerAria = t("triggerAria", { language: currentConfig.nativeLabel });

  return (
    <Suspense
      fallback={
        <button
          aria-label={triggerAria}
          className="icon-link locale-switcher-trigger"
          disabled
          type="button"
        >
          <Globe aria-hidden="true" size={20} />
        </button>
      }
    >
      <LocaleSwitcherDialog
        availableLocales={availableLocales}
        onNavigate={onNavigate}
        trigger={
          <DialogTrigger
            aria-label={triggerAria}
            className="icon-link locale-switcher-trigger"
            data-locale-switcher="header"
          >
            <Globe aria-hidden="true" size={20} />
          </DialogTrigger>
        }
      />
    </Suspense>
  );
};

export const MobileLocaleSwitcher = ({
  availableLocales,
  onNavigate,
}: LocaleSwitcherBaseProps) => {
  const currentConfig = getLocaleConfig(useCurrentLocale());
  const t = useTranslations("LocaleSwitcher");
  const triggerAria = t("triggerAria", { language: currentConfig.nativeLabel });

  const content = (
    <>
      <span className="inline-flex items-center gap-2">
        <Globe aria-hidden="true" size={18} />
        {t("label")}
      </span>
      <span dir={currentConfig.dir} lang={currentConfig.bcp47}>
        {currentConfig.nativeLabel}
      </span>
    </>
  );

  return (
    <Suspense
      fallback={
        <span className="locale-switcher-trigger locale-switcher-trigger-mobile">
          {content}
        </span>
      }
    >
      <LocaleSwitcherDialog
        availableLocales={availableLocales}
        onNavigate={onNavigate}
        trigger={
          <DialogTrigger
            aria-label={triggerAria}
            className="locale-switcher-trigger locale-switcher-trigger-mobile"
            data-locale-switcher="mobile"
          >
            {content}
          </DialogTrigger>
        }
      />
    </Suspense>
  );
};
