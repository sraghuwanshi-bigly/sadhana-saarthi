import { createClient } from "@supabase/supabase-js";

import { env } from "@/lib/env";

export type MatchedDocument = {
  id: string;
  content: string;
  metadata: Record<string, unknown>;
  source_file: string;
  similarity: number;
};

function getServiceClient() {
  return createClient(env.supabase.url(), env.supabase.serviceRoleKey());
}

export async function retrieveDocuments(
  queryEmbedding: number[],
  options?: { matchThreshold?: number; matchCount?: number }
): Promise<MatchedDocument[]> {
  const supabase = getServiceClient();

  const { data, error } = await supabase.rpc("match_documents", {
    query_embedding: queryEmbedding,
    match_threshold: options?.matchThreshold ?? 0.72,
    match_count: options?.matchCount ?? 5,
  });

  if (error) {
    throw new Error(`pgvector retrieval failed: ${error.message}`);
  }

  return (data ?? []) as MatchedDocument[];
}
