import { NextResponse } from 'next/server';
import fs from 'node:fs/promises';
import path from 'node:path';

export const runtime = 'nodejs';

export async function GET() {
  const filePath = path.join(process.cwd(), 'public', 'media', 'about', 'resume.pdf');
  const buf = await fs.readFile(filePath);
  const filename = "Arjun Aadhith's Resume 2k27.pdf";
  const encoded = encodeURIComponent(filename);

  return new NextResponse(buf, {
    status: 200,
    headers: {
      'Content-Type': 'application/pdf',
      'Content-Disposition': `attachment; filename="${filename}"; filename*=UTF-8''${encoded}`,
      'Content-Length': String(buf.byteLength),
      'Cache-Control': 'public, max-age=3600',
    },
  });
}
