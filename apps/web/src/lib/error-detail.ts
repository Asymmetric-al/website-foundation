const hasDigest = (error: Error): error is Error & { digest: string } =>
  "digest" in error && typeof error.digest === "string";

// Next.js 16 error boundaries receive unknown thrown values from client components.
// oxlint-disable-next-line anti-slop/no-unknown-parameters
export const describeBoundaryError = (error: unknown): string => {
  if (!(error instanceof Error)) {
    return String(error);
  }

  return hasDigest(error) ? error.digest : error.message;
};
