import type { WebClient } from "@slack/web-api";

interface Options {
  name: string;
  aliasFor: string;
}

export async function executeEmojiAddAlias(client: WebClient, opts: Options) {
  await client.admin.emoji.addAlias({ name: opts.name, alias_for: opts.aliasFor });
}
