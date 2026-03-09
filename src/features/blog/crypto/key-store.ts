/**
 * Manages the diary encryption key for the current browser session.
 *
 * - Salt: persisted in localStorage (permanent, per user).
 * - Key: held in a module-level variable (lost on page refresh — intentional).
 *   The user must re-enter their passphrase each session to unlock private entries.
 */

import { b64, unb64 } from '@/features/blog/crypto/diary-crypto.ts';

const SALT_KEY = 'diary_salt';

// In-memory key (CryptoKey is not serializable, so we keep it in module scope)
let _key: CryptoKey | null = null;

// ─── Salt ─────────────────────────────────────────────────────────────────────

/**
 * Get the per-user salt from localStorage.
 * If it doesn't exist, generate and persist a new one.
 */
export function getSalt(): Uint8Array {
  const stored = localStorage.getItem(SALT_KEY);
  if (stored) return unb64(stored);
  const salt = crypto.getRandomValues(new Uint8Array(16));
  localStorage.setItem(SALT_KEY, b64(salt));
  return salt;
}

// ─── Key ──────────────────────────────────────────────────────────────────────

/** Store the derived CryptoKey in memory for this session. */
export function saveKey(key: CryptoKey): void {
  _key = key;
}

/** Retrieve the in-session CryptoKey, or null if the diary is locked. */
export function getKey(): CryptoKey | null {
  return _key;
}

/** Lock the diary by discarding the in-memory key. */
export function clearKey(): void {
  _key = null;
}

/** True if the diary is currently unlocked. */
export function isUnlocked(): boolean {
  return _key !== null;
}
