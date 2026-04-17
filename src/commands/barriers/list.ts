import type { WebClient } from "@slack/web-api";

interface Options {
  cursor?: string;
  limit?: number;
}

export async function executeBarriersList(client: WebClient, opts: Options) {
  const response = await client.admin.barriers.list({
    ...(opts.cursor !== undefined ? { cursor: opts.cursor } : {}),
    ...(opts.limit !== undefined ? { limit: opts.limit } : {}),
  });
  return response.barriers ?? [];
}
