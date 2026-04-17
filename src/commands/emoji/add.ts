import type { WebClient } from "@slack/web-api";

interface Options {
  name: string;
  url: string;
}

export async function executeEmojiAdd(client: WebClient, opts: Options) {
  await client.admin.emoji.add({ name: opts.name, url: opts.url });
}
