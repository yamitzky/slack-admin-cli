import type { WebClient } from "@slack/web-api";

interface Options {
  barrieredFromUsergroupIds: string[];
  primaryUsergroupId: string;
}

export async function executeBarriersCreate(client: WebClient, opts: Options) {
  return await client.admin.barriers.create({
    barriered_from_usergroup_ids: opts.barrieredFromUsergroupIds,
    primary_usergroup_id: opts.primaryUsergroupId,
    restricted_subjects: ["im", "mpim", "call"],
  });
}
