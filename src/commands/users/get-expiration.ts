import type { WebClient } from "@slack/web-api";

interface Options {
  userId: string;
  teamId?: string;
}

export async function executeUsersGetExpiration(client: WebClient, opts: Options) {
  const params: Record<string, unknown> = { user_id: opts.userId };
  if (opts.teamId !== undefined) params.team_id = opts.teamId;
  return await client.apiCall("admin.users.getExpiration", params);
}
