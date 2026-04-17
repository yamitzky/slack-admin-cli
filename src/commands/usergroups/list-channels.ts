import type { WebClient } from "@slack/web-api";

interface Options {
  usergroupId: string;
  teamId?: string;
  includeNumMembers?: boolean;
}

export async function executeUsergroupsListChannels(client: WebClient, opts: Options) {
  const response = await client.admin.usergroups.listChannels({
    usergroup_id: opts.usergroupId,
    ...(opts.teamId !== undefined ? { team_id: opts.teamId } : {}),
    ...(opts.includeNumMembers !== undefined ? { include_num_members: opts.includeNumMembers } : {}),
  });
  return response.channels ?? [];
}
