import type { WebClient } from "@slack/web-api";

interface Options {
  barrierId: string;
}

export async function executeBarriersDelete(client: WebClient, opts: Options) {
  await client.admin.barriers.delete({ barrier_id: opts.barrierId });
}
