import type { WebClient } from "@slack/web-api";

interface Options {
  dateEndOfSupport?: number;
  dateSessionsStarted?: number;
}

export async function executeUsersUnsupportedVersionsExport(
  client: WebClient,
  opts: Options,
) {
  return await client.admin.users.unsupportedVersions.export({
    ...(opts.dateEndOfSupport !== undefined ? { date_end_of_support: opts.dateEndOfSupport } : {}),
    ...(opts.dateSessionsStarted !== undefined ? { date_sessions_started: opts.dateSessionsStarted } : {}),
  });
}
