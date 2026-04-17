import type { WebClient } from "@slack/web-api";

interface Options {
  teamId: string;
  sessionId: string;
}

export async function executeSessionInvalidate(client: WebClient, opts: Options) {
  await client.admin.users.session.invalidate({
    team_id: opts.teamId,
    session_id: opts.sessionId,
  });
}
