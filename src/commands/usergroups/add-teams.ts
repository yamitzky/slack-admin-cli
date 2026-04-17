import type { WebClient } from "@slack/web-api";

interface Options {
  usergroupId: string;
  teamIds: string[];
  autoProvision?: boolean;
}

export async function executeUsergroupsAddTeams(client: WebClient, opts: Options) {
  await client.admin.usergroups.addTeams({
    usergroup_id: opts.usergroupId,
    team_ids: opts.teamIds,
    ...(opts.autoProvision !== undefined ? { auto_provision: opts.autoProvision } : {}),
  });
}
