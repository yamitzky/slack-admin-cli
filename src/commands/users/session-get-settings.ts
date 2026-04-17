import type { WebClient } from "@slack/web-api";

interface Options {
  userIds: [string, ...string[]];
}

export async function executeSessionGetSettings(client: WebClient, opts: Options) {
  return await client.admin.users.session.getSettings({ user_ids: opts.userIds });
}
