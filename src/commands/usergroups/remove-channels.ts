import type { WebClient } from "@slack/web-api";

interface Options {
  usergroupId: string;
  channelIds: string[];
}

export async function executeUsergroupsRemoveChannels(client: WebClient, opts: Options) {
  await client.admin.usergroups.removeChannels({
    usergroup_id: opts.usergroupId,
    channel_ids: opts.channelIds,
  });
}
