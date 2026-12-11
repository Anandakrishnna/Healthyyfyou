import fs from "node:fs";
import path from "node:path";
import { NextResponse } from "next/server";
import { resolveAssetsDir } from "@/lib/policyPdfs";

export async function GET(
  _request: Request,
  context: { params: Promise<{ filename: string }> }
) {
  const { filename } = await context.params;
  const decoded = decodeURIComponent(filename);

  // Prevent path traversal and restrict strictly to PDF files in assets/
  if (
    !decoded ||
    path.basename(decoded) !== decoded ||
    !decoded.toLowerCase().endsWith(".pdf")
  ) {
    return NextResponse.json({ error: "Invalid PDF filename" }, { status: 400 });
  }

  const assetsDir = resolveAssetsDir();
  if (!assetsDir) {
    return NextResponse.json({ error: "Assets directory not found" }, { status: 404 });
  }

  const targetPath = path.resolve(assetsDir, decoded);
  if (!targetPath.startsWith(assetsDir + path.sep)) {
    return NextResponse.json({ error: "Invalid path" }, { status: 403 });
  }

  if (!fs.existsSync(targetPath) || !fs.statSync(targetPath).isFile()) {
    return NextResponse.json({ error: "PDF not found" }, { status: 404 });
  }

  const buffer = fs.readFileSync(targetPath);
  return new NextResponse(buffer, {
    status: 200,
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `inline; filename="${decoded.replace(/"/g, "")}"`,
      "Cache-Control": "public, max-age=3600",
    },
  });
}
