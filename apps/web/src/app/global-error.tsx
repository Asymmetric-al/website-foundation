"use client";

import { useEffect, useSyncExternalStore } from "react";

import {
  getLocaleConfig,
  stripLocalePrefix,
  toLocalePath,
} from "@/i18n/locales";
import type { SiteLocale } from "@/i18n/locales";
import { contact } from "@/lib/contact";
import { describeBoundaryError } from "@/lib/error-detail";

interface GlobalErrorCopy {
  title: string;
  eyebrow: string;
  heading: string;
  bodyPrefix: string;
  tryAgain: string;
  returnHome: string;
}

const errorCopyByLocale: Record<SiteLocale, GlobalErrorCopy> = {
  en: {
    title: "Frontier Treks — Page unavailable",
    eyebrow: "Frontier Treks · Kathmandu",
    heading: "Something went wrong",
    bodyPrefix:
      "We couldn’t finish loading this page. Try reloading, return to the homepage, or contact our Kathmandu office directly at ",
    tryAgain: "Try again",
    returnHome: "Return home",
  },
  zh: {
    title: "Frontier Treks — 页面暂不可用",
    eyebrow: "Frontier Treks · 加德满都",
    heading: "页面加载出错",
    bodyPrefix:
      "我们无法完成此页面的加载。请重试、返回首页，或直接发邮件联系我们的加德满都办公室：",
    tryAgain: "重试",
    returnHome: "返回首页",
  },
  de: {
    title: "Frontier Treks — Seite nicht verfügbar",
    eyebrow: "Frontier Treks · Kathmandu",
    heading: "Etwas ist schiefgelaufen",
    bodyPrefix:
      "Diese Seite konnte nicht vollständig geladen werden. Versuchen Sie es erneut, kehren Sie zur Startseite zurück oder schreiben Sie unserem Büro in Kathmandu direkt an ",
    tryAgain: "Erneut versuchen",
    returnHome: "Zur Startseite",
  },
  fr: {
    title: "Frontier Treks — Page indisponible",
    eyebrow: "Frontier Treks · Katmandou",
    heading: "Une erreur est survenue",
    bodyPrefix:
      "Nous n’avons pas pu terminer le chargement de cette page. Réessayez, revenez à l’accueil ou contactez directement notre bureau de Katmandou à ",
    tryAgain: "Réessayer",
    returnHome: "Retour à l’accueil",
  },
  es: {
    title: "Frontier Treks — Página no disponible",
    eyebrow: "Frontier Treks · Katmandú",
    heading: "Algo salió mal",
    bodyPrefix:
      "No pudimos terminar de cargar esta página. Inténtelo de nuevo, vuelva al inicio o escriba directamente a nuestra oficina de Katmandú en ",
    tryAgain: "Intentar de nuevo",
    returnHome: "Volver al inicio",
  },
  da: {
    title: "Frontier Treks — Siden er ikke tilgængelig",
    eyebrow: "Frontier Treks · Kathmandu",
    heading: "Noget gik galt",
    bodyPrefix:
      "Vi kunne ikke indlæse denne side færdig. Prøv igen, vend tilbage til forsiden, eller kontakt vores kontor i Kathmandu direkte på ",
    tryAgain: "Prøv igen",
    returnHome: "Til forsiden",
  },
  sv: {
    title: "Frontier Treks — Sidan är inte tillgänglig",
    eyebrow: "Frontier Treks · Katmandu",
    heading: "Något gick fel",
    bodyPrefix:
      "Vi kunde inte ladda klart den här sidan. Försök igen, gå tillbaka till startsidan eller kontakta vårt kontor i Katmandu direkt på ",
    tryAgain: "Försök igen",
    returnHome: "Till startsidan",
  },
  fi: {
    title: "Frontier Treks — Sivu ei ole käytettävissä",
    eyebrow: "Frontier Treks · Kathmandu",
    heading: "Jokin meni pieleen",
    bodyPrefix:
      "Sivun lataaminen ei onnistunut. Yritä uudelleen, palaa etusivulle tai ota suoraan yhteyttä Kathmandun toimistoomme osoitteessa ",
    tryAgain: "Yritä uudelleen",
    returnHome: "Palaa etusivulle",
  },
  pt: {
    title: "Frontier Treks — Página indisponível",
    eyebrow: "Frontier Treks · Katmandu",
    heading: "Algo deu errado",
    bodyPrefix:
      "Não foi possível concluir o carregamento desta página. Tente novamente, volte à página inicial ou escreva diretamente ao nosso escritório em Katmandu em ",
    tryAgain: "Tentar novamente",
    returnHome: "Voltar ao início",
  },
  ru: {
    title: "Frontier Treks — Страница недоступна",
    eyebrow: "Frontier Treks · Катманду",
    heading: "Произошла ошибка",
    bodyPrefix:
      "Не удалось загрузить эту страницу. Попробуйте обновить её, вернуться на главную или написать напрямую в наш офис в Катманду: ",
    tryAgain: "Попробовать снова",
    returnHome: "На главную",
  },
  ar: {
    title: "Frontier Treks — الصفحة غير متاحة",
    eyebrow: "Frontier Treks · كاتماندو",
    heading: "حدث خطأ ما",
    bodyPrefix:
      "تعذّر إكمال تحميل هذه الصفحة. حاول مرة أخرى، أو عُد إلى الصفحة الرئيسية، أو تواصل مباشرة مع مكتبنا في كاتماندو عبر ",
    tryAgain: "حاول مرة أخرى",
    returnHome: "العودة إلى الرئيسية",
  },
};

const subscribeNoop = () => () => {
  // Pathname is read once on client render of the error boundary.
};

const readClientLocale = (): SiteLocale =>
  stripLocalePrefix(window.location.pathname).locale;

const readServerLocale = (): SiteLocale => "en";

export default function GlobalError({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  const locale = useSyncExternalStore(
    subscribeNoop,
    readClientLocale,
    readServerLocale
  );

  useEffect(() => {
    console.error("Global error boundary:", describeBoundaryError(error));
  }, [error]);

  const config = getLocaleConfig(locale);
  const copy = errorCopyByLocale[locale];
  const homeHref = toLocalePath("/", locale);

  return (
    <html dir={config.dir} lang={config.bcp47} suppressHydrationWarning>
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          display: "grid",
          placeItems: "center",
          padding: "2rem 1.25rem",
          background: "#f6f2e9",
          color: "#142228",
          fontFamily: "system-ui, -apple-system, sans-serif",
          lineHeight: 1.6,
        }}
      >
        <title>{copy.title}</title>
        <main role="alert" style={{ maxWidth: "36rem" }}>
          <p
            style={{
              margin: "0 0 0.75rem",
              fontSize: "0.78rem",
              fontWeight: 700,
              letterSpacing: locale === "ar" ? "0" : "0.1em",
              textTransform: locale === "ar" ? "none" : "uppercase",
              color: "#9a3b14",
            }}
          >
            {copy.eyebrow}
          </p>
          <h1 style={{ margin: "0 0 0.75rem", fontSize: "2rem" }}>
            {copy.heading}
          </h1>
          <p style={{ margin: "0 0 1.5rem", color: "#3d4d54" }}>
            {copy.bodyPrefix}
            <a href={`mailto:${contact.email}`} style={{ color: "#142228" }}>
              <bdi dir="ltr">{contact.email}</bdi>
            </a>
            .
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem" }}>
            <button
              onClick={() => {
                retry();
              }}
              style={{
                padding: "0.75rem 1.35rem",
                borderRadius: "999px",
                border: "none",
                background: "#b54516",
                color: "#ffffff",
                fontWeight: 600,
                cursor: "pointer",
              }}
              type="button"
            >
              {copy.tryAgain}
            </button>
            <a
              href={homeHref}
              style={{
                padding: "0.75rem 1.35rem",
                borderRadius: "999px",
                border: "1px solid #142228",
                color: "#142228",
                textDecoration: "none",
                fontWeight: 600,
              }}
            >
              {copy.returnHome}
            </a>
          </div>
        </main>
      </body>
    </html>
  );
}
