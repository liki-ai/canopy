import { NextRequest } from 'next/server';
import { verifyMetaSignature } from '@/lib/verifyMetaSignature';

export const runtime = 'nodejs'; // ensure Node runtime
export const dynamic = 'force-dynamic'; // avoid caching

export async function GET(req: NextRequest) {
  const url = new URL(req.url);
  const mode = url.searchParams.get('hub.mode');
  const token = url.searchParams.get('hub.verify_token');
  const challenge = url.searchParams.get('hub.challenge');

  if (mode === 'subscribe' && token === process.env.META_VERIFY_TOKEN) {
    return new Response(challenge ?? '', {
      status: 200,
      headers: { 'Content-Type': 'text/plain' },
    });
  }
  return new Response('Forbidden', { status: 403 });
}

export async function POST(req: NextRequest) {
  const appSecret = process.env.META_APP_SECRET;
  const headerSig = req.headers.get('x-hub-signature-256');
  const raw = await req.text(); // raw body for signature calc

  if (!verifyMetaSignature(raw, headerSig, appSecret)) {
    return new Response('Unauthorized', { status: 401 });
  }

  // Parse safely and do minimal logging for now.
  try {
    const body = JSON.parse(raw);
    // Minimal NO-OP handler: respond quickly; just log leadgen IDs
    for (const entry of body.entry ?? []) {
      for (const change of entry.changes ?? []) {
        if (change.field === 'leadgen') {
          console.log('Received leadgen change:', change.value?.leadgen_id, 'form:', change.value?.form_id);
        }
      }
    }
  } catch {
    // swallow parse errors; Meta expects 200 if signature is valid
  }

  return new Response('OK', { status: 200 });
}
