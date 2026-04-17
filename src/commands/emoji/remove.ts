import type { WebClient } from "@slack/web-api";

interface Options {
  name: string;
}

export async function executeEmojiRemove(client: WebClient, opts: Options) {
  await client.admin.emoji.remove({ name: opts.name });
}
