import type { WebClient } from "@slack/web-api";

interface Options {
  usergroupId: string;
  channelIds: string[];
  teamId?: string;
}

export async function executeUsergroupsAddChannels(client: WebClient, opts: Options) {
  await client.admin.usergroups.addChannels({
    usergroup_id: opts.usergroupId,
    channel_ids: opts.channelIds,
    ...(opts.teamId !== undefined ? { team_id: opts.teamId } : {}),
  });
}
