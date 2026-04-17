import type { WebClient } from "@slack/web-api";

interface Options {
  userIds: [string, ...string[]];
}

export async function executeSessionClearSettings(client: WebClient, opts: Options) {
  await client.admin.users.session.clearSettings({ user_ids: opts.userIds });
}
