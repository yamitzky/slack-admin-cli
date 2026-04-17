import type { WebClient } from "@slack/web-api";

interface Options {
  userIds: [string, ...string[]];
  desktopAppBrowserQuit?: boolean;
  duration?: number;
}

export async function executeSessionSetSettings(client: WebClient, opts: Options) {
  await client.admin.users.session.setSettings({
    user_ids: opts.userIds,
    ...(opts.desktopAppBrowserQuit !== undefined ? { desktop_app_browser_quit: opts.desktopAppBrowserQuit } : {}),
    ...(opts.duration !== undefined ? { duration: opts.duration } : {}),
  });
}
