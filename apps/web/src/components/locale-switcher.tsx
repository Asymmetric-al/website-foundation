"use client";

import { ArrowUpRight, Check, Globe } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { getLocaleConfig, isSiteLocale, siteLocales } from "@/i18n/locales";
import type { SiteLocale } from "@/i18n/locales";
import { Link, usePathname } from "@/i18n/navigation";
import { buildSwitchLocaleTarget } from "@/lib/i18n/switch-url";

interface LocaleSwitcherProps {
  availableLocales?: readonly SiteLocale[];
  variant?: "header" | "mobile";
  onNavigate?: () => void;
}

const LocaleSwitcherFallback = ({
  variant,
  currentLocale,
}: {
  variant: "header" | "mobile";
  currentLocale: SiteLocale;
}) => {
  const t = useTranslations("LocaleSwitcher");
  const currentConfig = getLocaleConfig(currentLocale);

  if (variant === "mobile") {
    return (
      <span className="locale-switcher-trigger locale-switcher-trigger-mobile">
        <span className="inline-flex items-center gap-2">
          <Globe aria-hidden="true" size={18} />
          {t("label")}
        </span>
        <span dir={currentConfig.dir} lang={currentConfig.bcp47}>
          {currentConfig.nativeLabel}
        </span>
      </span>
    );
  }

  return (
    <button
      aria-label={t("triggerAria", { language: currentConfig.nativeLabel })}
      className="icon-link locale-switcher-trigger"
      disabled
      type="button"
    >
      <Globe aria-hidden="true" size={20} />
    </button>
  );
};

const LocaleSwitcherInner = ({
  availableLocales,
  variant = "header",
  onNavigate,
}: LocaleSwitcherProps) => {
  const rawLocale = useLocale();
  const currentLocale: SiteLocale = isSiteLocale(rawLocale) ? rawLocale : "en";
  const currentConfig = getLocaleConfig(currentLocale);
  const t = useTranslations("LocaleSwitcher");
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [open, setOpen] = useState(false);
  const [hash, setHash] = useState("");

  const handleOpenChange = (nextOpen: boolean) => {
    if (nextOpen && typeof window !== "undefined") {
      setHash(window.location.hash);
    }

    setOpen(nextOpen);
  };

  return (
    <Dialog onOpenChange={handleOpenChange} open={open}>
      {variant === "mobile" ? (
        <DialogTrigger
          aria-label={t("triggerAria", { language: currentConfig.nativeLabel })}
          className="locale-switcher-trigger locale-switcher-trigger-mobile"
          data-locale-switcher="mobile"
        >
          <span className="inline-flex items-center gap-2">
            <Globe aria-hidden="true" size={18} />
            {t("label")}
          </span>
          <span dir={currentConfig.dir} lang={currentConfig.bcp47}>
            {currentConfig.nativeLabel}
          </span>
        </DialogTrigger>
      ) : (
        <DialogTrigger
          aria-label={t("triggerAria", { language: currentConfig.nativeLabel })}
          className="icon-link locale-switcher-trigger"
          data-locale-switcher="header"
        >
          <Globe aria-hidden="true" size={20} />
        </DialogTrigger>
      )}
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

            return (
              <li key={code}>
                <Link
                  aria-current={isCurrent ? "true" : undefined}
                  className="locale-option"
                  data-current={isCurrent ? "true" : undefined}
                  data-unavailable={target.available ? undefined : "true"}
                  href={target.href}
                  locale={target.locale}
                  onNavigate={() => {
                    setOpen(false);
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
                </Link>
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

export const LocaleSwitcher = ({
  availableLocales,
  variant = "header",
  onNavigate,
}: LocaleSwitcherProps) => {
  const rawLocale = useLocale();
  const currentLocale: SiteLocale = isSiteLocale(rawLocale) ? rawLocale : "en";

  return (
    <Suspense
      fallback={
        <LocaleSwitcherFallback
          currentLocale={currentLocale}
          variant={variant}
        />
      }
    >
      <LocaleSwitcherInner
        availableLocales={availableLocales}
        onNavigate={onNavigate}
        variant={variant}
      />
    </Suspense>
  );
};
