import type { WebClient } from "@slack/web-api";

interface Options {
  cursor?: string;
  limit?: number;
}

export async function executeEmojiList(client: WebClient, opts: Options) {
  return await client.admin.emoji.list({
    ...(opts.cursor !== undefined ? { cursor: opts.cursor } : {}),
    ...(opts.limit !== undefined ? { limit: opts.limit } : {}),
  });
}
