import crypto from 'node:crypto';

/** Default DNS-derived namespace UUID for deterministic preset-compiler IDs */
export const DEFAULT_UUID_NAMESPACE = '6ba7b810-9dad-11d1-80b4-00c04fd430c8';

function uuidToBytes(uuid: string): Uint8Array {
  const hex = uuid.replace(/-/g, '');
  if (hex.length !== 32) {
    throw new Error(`Invalid namespace UUID: "${uuid}"`);
  }
  const bytes = new Uint8Array(16);
  for (let i = 0; i < 16; i++) {
    bytes[i] = parseInt(hex.slice(i * 2, i * 2 + 2), 16);
  }
  return bytes;
}

function bytesToUuid(bytes: Uint8Array): string {
  const hex = Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20, 32)}`;
}

/**
 * Generates a stable, RFC 4122 UUIDv5 (SHA-1) from a namespace UUID and logical name.
 * Zero external dependencies; identical inputs always produce the exact same UUID.
 */
export function deterministicUuid(
  name: string,
  namespace: string = DEFAULT_UUID_NAMESPACE,
): string {
  const nsBytes = uuidToBytes(namespace);
  const nameBytes = Buffer.from(name, 'utf8');
  const hash = crypto.createHash('sha1').update(nsBytes).update(nameBytes).digest();

  const out = new Uint8Array(16);
  out.set(hash.subarray(0, 16));
  // RFC 4122 version 5 (0101) & variant (10xx)
  out[6] = (out[6]! & 0x0f) | 0x50;
  out[8] = (out[8]! & 0x3f) | 0x80;

  return bytesToUuid(out);
}

/**
 * Creates a scoped ID resolver for a preset.
 * Uses optional `overrides` map first (useful for drop-in legacy UUID migration),
 * falling back to deterministic UUIDv5 derived from `<presetSlug>:<kind>:<key>`.
 */
export function createIdResolver(
  presetSlug: string,
  overrides?: Readonly<Record<string, string>>,
  namespace: string = DEFAULT_UUID_NAMESPACE,
): (kind: string, key: string, explicitId?: string) => string {
  const presetNs = deterministicUuid(`preset:${presetSlug}`, namespace);
  return (kind: string, key: string, explicitId?: string): string => {
    if (explicitId) return explicitId;
    const composite = `${kind}:${key}`;
    if (overrides && composite in overrides) {
      return overrides[composite]!;
    }
    return deterministicUuid(composite, presetNs);
  };
}
