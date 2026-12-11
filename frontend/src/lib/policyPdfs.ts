import fs from "node:fs";
import path from "node:path";
import type { LocalPdfDoc } from "@/types/aloha";

export function resolveAssetsDir(): string | null {
  const candidates = [
    path.resolve(process.cwd(), "..", "assets"),
    path.resolve(process.cwd(), "assets"),
  ];

  for (const dir of candidates) {
    if (fs.existsSync(dir) && fs.statSync(dir).isDirectory()) {
      return dir;
    }
  }
  return null;
}

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  const kb = bytes / 1024;
  if (kb < 1024) return `${kb.toFixed(0)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function formatPdfTitle(filename: string): string {
  return filename
    .replace(/\.pdf$/i, "")
    .replace(/[-_]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function getLocalPolicyPdfs(): LocalPdfDoc[] {
  const assetsDir = resolveAssetsDir();
  if (!assetsDir) return [];

  try {
    const entries = fs.readdirSync(assetsDir, { withFileTypes: true });
    return entries
      .filter((entry) => entry.isFile() && entry.name.toLowerCase().endsWith(".pdf"))
      .sort((a, b) => a.name.localeCompare(b.name))
      .map((entry) => {
        const fullPath = path.join(assetsDir, entry.name);
        const stats = fs.statSync(fullPath);
        return {
          filename: entry.name,
          title: formatPdfTitle(entry.name),
          sizeLabel: formatFileSize(stats.size),
          url: `/api/pdfs/${encodeURIComponent(entry.name)}`,
        };
      });
  } catch {
    return [];
  }
}
