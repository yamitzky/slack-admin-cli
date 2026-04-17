import type { WebClient } from "@slack/web-api";

interface Options {
  userId: string;
  expirationTs: number;
  teamId?: string;
}

export async function executeUsersSetExpiration(client: WebClient, opts: Options) {
  await client.admin.users.setExpiration({
    user_id: opts.userId,
    expiration_ts: opts.expirationTs,
    ...(opts.teamId !== undefined ? { team_id: opts.teamId } : {}),
  });
}
