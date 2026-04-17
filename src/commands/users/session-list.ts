import type { WebClient } from "@slack/web-api";

interface Options {
  teamId?: string;
  userId?: string;
  cursor?: string;
  limit?: number;
}

export async function executeSessionList(client: WebClient, opts: Options) {
  const pagination = {
    ...(opts.cursor !== undefined ? { cursor: opts.cursor } : {}),
    ...(opts.limit !== undefined ? { limit: opts.limit } : {}),
  };

  if (opts.teamId !== undefined && opts.userId !== undefined) {
    return await client.admin.users.session.list({
      team_id: opts.teamId,
      user_id: opts.userId,
      ...pagination,
    });
  }

  if (opts.teamId !== undefined || opts.userId !== undefined) {
    throw new Error("--team-id and --user-id must be provided together.");
  }

  return await client.admin.users.session.list(pagination);
}
