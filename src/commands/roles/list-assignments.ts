import type { WebClient } from "@slack/web-api";

interface Options {
  entityIds?: [string, ...string[]];
  roleIds?: string[];
  sortDir?: "asc" | "desc";
  cursor?: string;
  limit?: number;
}

export async function executeRolesListAssignments(client: WebClient, opts: Options) {
  return await client.admin.roles.listAssignments({
    ...(opts.entityIds !== undefined ? { entity_ids: opts.entityIds } : {}),
    ...(opts.roleIds !== undefined ? { role_ids: opts.roleIds } : {}),
    ...(opts.sortDir !== undefined ? { sort_dir: opts.sortDir } : {}),
    ...(opts.cursor !== undefined ? { cursor: opts.cursor } : {}),
    ...(opts.limit !== undefined ? { limit: opts.limit } : {}),
  });
}
