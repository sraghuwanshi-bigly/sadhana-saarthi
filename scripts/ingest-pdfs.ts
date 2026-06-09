import { createClient } from "@supabase/supabase-js";
import { PDFLoader } from "@langchain/community/document_loaders/fs/pdf";
import { OpenAIEmbeddings } from "@langchain/openai";
import { RecursiveCharacterTextSplitter } from "@langchain/textsplitters";
import * as dotenv from "dotenv";
import { readdir } from "fs/promises";
import path from "path";

dotenv.config({ path: ".env.local" });

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

const embeddings = new OpenAIEmbeddings({
  model: "text-embedding-3-small",
  apiKey: process.env.OPENAI_API_KEY!,
});

const splitter = new RecursiveCharacterTextSplitter({
  chunkSize: 1000,
  chunkOverlap: 200,
  separators: ["\n\n", "\n", ". ", "। ", "! ", "? "],
});

async function ingestPDF(filePath: string): Promise<void> {
  const filename = path.basename(filePath);
  console.log(`\nProcessing: ${filename}`);

  const { count } = await supabase
    .from("documents")
    .select("*", { count: "exact", head: true })
    .eq("source_file", filename);

  if (count && count > 0) {
    console.log(`  Skipping: ${filename} already has ${count} chunks`);
    return;
  }

  const loader = new PDFLoader(filePath);
  const rawDocs = await loader.load();
  const chunks = await splitter.splitDocuments(rawDocs);

  console.log(`  Chunks: ${chunks.length}`);

  const BATCH_SIZE = 50;
  for (let i = 0; i < chunks.length; i += BATCH_SIZE) {
    const batch = chunks.slice(i, i + BATCH_SIZE);
    const texts = batch.map((c) => c.pageContent);
    const embeddingVectors = await embeddings.embedDocuments(texts);

    const rows = batch.map((chunk, j) => ({
      content: chunk.pageContent,
      embedding: embeddingVectors[j],
      metadata: chunk.metadata,
      source_file: filename,
      chunk_index: i + j,
    }));

    const { error } = await supabase.from("documents").insert(rows);
    if (error) throw new Error(`Insert error: ${error.message}`);

    console.log(
      `  Embedded chunks ${i + 1}–${Math.min(i + BATCH_SIZE, chunks.length)}`
    );

    await new Promise((resolve) => setTimeout(resolve, 200));
  }

  console.log(`  Done: ${filename}`);
}

async function main() {
  const pdfDir = path.join(process.cwd(), "scripts", "pdfs");
  const files = (await readdir(pdfDir)).filter((f) =>
    f.toLowerCase().endsWith(".pdf")
  );

  if (files.length === 0) {
    console.error("No PDFs found in scripts/pdfs/");
    process.exit(1);
  }

  console.log(`Found ${files.length} PDFs to process`);

  for (const file of files) {
    await ingestPDF(path.join(pdfDir, file));
  }

  console.log("\nAll PDFs ingested successfully");
}

main().catch((err: unknown) => {
  console.error(err);
  process.exit(1);
});
