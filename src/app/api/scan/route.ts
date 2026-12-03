import { randomUUID } from 'node:crypto';
import { NextResponse, type NextRequest } from 'next/server';
import { analyzeMessage } from '@/lib/analyzers/message';
import { analyzeUrl } from '@/lib/analyzers/url';
import { buildExplanation } from '@/lib/explain';
import { isGeminiConfigured } from '@/lib/gemini';
import { rateLimit } from '@/lib/rate-limit';
import type { ScanRequestBody } from '@/lib/types';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const MAX_MESSAGE_LENGTH = 5000;
const MAX_URL_LENGTH = 2048;

function jsonError(message: string, status: number, extra?: Record<string, string>) {
  return NextResponse.json(
    { error: message },
    { status, headers: { 'Cache-Control': 'no-store', ...extra } },
  );
}

export async function GET() {
  return NextResponse.json(
    {
      status: 'ok',
      app: 'PhishPhantom',
      aiConfigured: isGeminiConfigured(),
    },
    { headers: { 'Cache-Control': 'no-store' } },
  );
}

export async function POST(request: NextRequest) {
  const forwarded = request.headers.get('x-forwarded-for');
  const ip = forwarded?.split(',')[0]?.trim() || request.headers.get('x-real-ip') || 'local';
  const limit = rateLimit(ip);

  if (!limit.ok) {
    return jsonError('Too many scans in a short time. Give the spirits a minute to rest.', 429, {
      'Retry-After': String(limit.retryAfterSeconds),
    });
  }

  let body: ScanRequestBody;
  try {
    body = (await request.json()) as ScanRequestBody;
  } catch {
    return jsonError('Request body must be valid JSON.', 400);
  }

  const kind = body?.kind;
  const content = typeof body?.content === 'string' ? body.content.trim() : '';

  if (kind !== 'message' && kind !== 'url') {
    return jsonError('Scan type must be either "message" or "url".', 400);
  }

  const maxLength = kind === 'url' ? MAX_URL_LENGTH : MAX_MESSAGE_LENGTH;

  if (content.length === 0) {
    return jsonError('Nothing to scan. Paste a message or link first.', 400);
  }

  if (content.length > maxLength) {
    return jsonError(`That is too long. Keep it under ${maxLength.toLocaleString()} characters.`, 413);
  }

  try {
    const analysis = kind === 'url' ? analyzeUrl(content) : analyzeMessage(content);
    const explanation = await buildExplanation(analysis);

    return NextResponse.json(
      {
        ...analysis,
        ...explanation,
        id: randomUUID(),
        createdAt: new Date().toISOString(),
      },
      { headers: { 'Cache-Control': 'no-store' } },
    );
  } catch {
    return jsonError('The scan failed unexpectedly. Please try again.', 500);
  }
}
