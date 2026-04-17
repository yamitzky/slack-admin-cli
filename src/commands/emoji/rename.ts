import type { WebClient } from "@slack/web-api";

interface Options {
  name: string;
  newName: string;
}

export async function executeEmojiRename(client: WebClient, opts: Options) {
  await client.admin.emoji.rename({ name: opts.name, new_name: opts.newName });
}
