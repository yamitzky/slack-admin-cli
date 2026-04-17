import type { WebClient } from "@slack/web-api";

interface Options {
  teamId: string;
  channelIds: string[];
}

export async function executeSetDefaultChannels(client: WebClient, opts: Options) {
  await client.admin.teams.settings.setDefaultChannels({
    team_id: opts.teamId,
    channel_ids: opts.channelIds,
  });
}
