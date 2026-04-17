import type { WebClient } from "@slack/web-api";

interface Options {
  barrierId: string;
  barrieredFromUsergroupIds: string[];
  primaryUsergroupId: string;
}

export async function executeBarriersUpdate(client: WebClient, opts: Options) {
  return await client.admin.barriers.update({
    barrier_id: opts.barrierId,
    barriered_from_usergroup_ids: opts.barrieredFromUsergroupIds,
    primary_usergroup_id: opts.primaryUsergroupId,
    restricted_subjects: ["im", "mpim", "call"],
  });
}
