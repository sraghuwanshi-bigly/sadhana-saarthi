import { OpenAIEmbeddings } from "@langchain/openai";

import { env } from "@/lib/env";

const embedder = new OpenAIEmbeddings({
  model: "text-embedding-3-small",
  apiKey: env.openai.apiKey(),
});

export async function embedQuery(text: string): Promise<number[]> {
  const [vector] = await embedder.embedDocuments([text]);
  return vector;
}
