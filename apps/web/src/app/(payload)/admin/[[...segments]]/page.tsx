import config from "@payload-config";
import { generatePageMetadata, RootPage } from "@payloadcms/next/views";

import { importMap } from "../importMap.js";

interface AdminPageProps {
  params: Promise<{ segments: string[] }>;
  searchParams: Promise<Record<string, string | string[]>>;
}

export const generateMetadata = async ({
  params,
  searchParams,
}: AdminPageProps) =>
  await generatePageMetadata({ config, params, searchParams });

export default async function AdminPage({
  params,
  searchParams,
}: AdminPageProps) {
  return await RootPage({ config, importMap, params, searchParams });
}
