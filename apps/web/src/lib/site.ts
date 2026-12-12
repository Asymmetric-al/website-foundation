export const getSiteOrigin = () => {
  const value = (process.env.SITE_URL ?? "").trim();

  if (!value) {
    return null;
  }

  const url = new URL(value);

  if (
    url.protocol !== "https:" ||
    url.username ||
    url.password ||
    url.pathname !== "/" ||
    url.search ||
    url.hash
  ) {
    throw new Error(
      "SITE_URL must be an HTTPS origin with no path or credentials."
    );
  }

  return url.origin;
};

export const canIndexSite = () => {
  const deployment = process.env.VERCEL_ENV ?? "";

  if (
    process.env.SITE_INDEXABLE !== "true" ||
    (deployment !== "" && deployment !== "production")
  ) {
    return false;
  }

  if (getSiteOrigin() === null) {
    throw new Error("SITE_INDEXABLE requires SITE_URL.");
  }

  return true;
};
