import type { WebClient } from "@slack/web-api";

interface Options {
  type: "member" | "public_channel";
  date?: string;
  metadataOnly?: boolean;
}

export async function executeAnalyticsGetFile(client: WebClient, opts: Options) {
  if (opts.type === "member") {
    if (opts.date === undefined) {
      throw new Error("--date is required when --type=member.");
    }
    return await client.admin.analytics.getFile({ type: "member", date: opts.date });
  }

  if (opts.metadataOnly === true) {
    return await client.admin.analytics.getFile({
      type: "public_channel",
      metadata_only: true,
    });
  }

  if (opts.date === undefined) {
    throw new Error("--date is required unless --metadata-only is set.");
  }
  return await client.admin.analytics.getFile({
    type: "public_channel",
    date: opts.date,
  });
}
