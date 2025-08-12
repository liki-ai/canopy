import crypto from 'crypto';

/**
 * Verify Meta (Facebook) X-Hub-Signature-256 header using your App Secret.
 * Returns true if the signature matches; false otherwise.
 */
export function verifyMetaSignature(rawBody: string, headerSig: string | null, appSecret?: string): boolean {
  if (!headerSig || !headerSig.startsWith('sha256=')) return false;
  if (!appSecret) return false;
  const hmac = crypto.createHmac('sha256', appSecret).update(rawBody).digest('hex');
  const expected = `sha256=${hmac}`;
  try {
    // timing safe compare
    const a = Buffer.from(expected, 'utf8');
    const b = Buffer.from(headerSig, 'utf8');
    if (a.length !== b.length) return false;
    return crypto.timingSafeEqual(a, b);
  } catch {
    return false;
  }
}
