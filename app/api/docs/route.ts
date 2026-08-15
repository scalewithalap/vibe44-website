import { NextRequest } from "next/server";
import { docsSource } from "@/lib/docs/source";
import { createFromSource } from "fumadocs-core/search/server";

const { GET: searchHandler } = createFromSource(docsSource);

export async function GET(request: NextRequest) {
  return searchHandler(request);
}
