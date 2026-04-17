import type { WebClient } from "@slack/web-api";

interface Options {
  channel: string;
}

export async function executeConversationsUnlinkObjects(
  client: WebClient,
  opts: Options,
) {
  await client.apiCall("admin.conversations.unlinkObjects", {
    channel: opts.channel,
  });
}
