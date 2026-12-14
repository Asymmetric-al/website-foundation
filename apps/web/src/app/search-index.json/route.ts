import { buildSearchIndexResponse } from "../search-index/response";

export const dynamic = "force-dynamic";

export const GET = async () => await buildSearchIndexResponse("en");
