/**
 * Diary encryption using the native Web Crypto API (AES-256-GCM + PBKDF2).
 * No external dependencies — runs entirely in the browser.
 */

const enc = new TextEncoder();
const dec = new TextDecoder();

// ─── Base64 Helpers ───────────────────────────────────────────────────────────

export const b64 = (buf: Uint8Array): string => btoa(String.fromCharCode(...buf));
export const unb64 = (s: string): Uint8Array =>
  Uint8Array.from(atob(s), (c) => c.charCodeAt(0));

// ─── Key Derivation ───────────────────────────────────────────────────────────

/**
 * Derive a 256-bit AES-GCM CryptoKey from a passphrase + salt using PBKDF2.
 */
export async function deriveKey(passphrase: string, salt: Uint8Array): Promise<CryptoKey> {
  const baseKey = await crypto.subtle.importKey(
    'raw',
    enc.encode(passphrase),
    'PBKDF2',
    false,
    ['deriveKey'],
  );
  return crypto.subtle.deriveKey(
    { name: 'PBKDF2', salt: new Uint8Array(salt), iterations: 200_000, hash: 'SHA-256' },
    baseKey,
    { name: 'AES-GCM', length: 256 },
    false,
    ['encrypt', 'decrypt'],
  );
}

// ─── Encrypt / Decrypt ────────────────────────────────────────────────────────

/**
 * Encrypt a plaintext string with AES-256-GCM.
 * Returns base64-encoded ciphertext and IV strings.
 */
export async function encryptContent(
  plaintext: string,
  key: CryptoKey,
): Promise<{ ciphertext: string; iv: string }> {
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const cipherBuf = await crypto.subtle.encrypt(
    { name: 'AES-GCM', iv },
    key,
    enc.encode(plaintext),
  );
  return { ciphertext: b64(new Uint8Array(cipherBuf)), iv: b64(iv) };
}

/**
 * Decrypt an AES-256-GCM ciphertext.
 * Throws if the key or IV is incorrect (authentication tag failure).
 */
export async function decryptContent(
  ciphertext: string,
  ivB64: string,
  key: CryptoKey,
): Promise<string> {
  const plainBuf = await crypto.subtle.decrypt(
    { name: 'AES-GCM', iv: new Uint8Array(unb64(ivB64)) },
    key,
    new Uint8Array(unb64(ciphertext)),
  );
  return dec.decode(plainBuf);
}
