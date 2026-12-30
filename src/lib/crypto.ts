const PASSPHRASE = 'LendSwift-demo-only-change-before-production';
async function getKey() {
  const material = await crypto.subtle.importKey('raw', new TextEncoder().encode(PASSPHRASE), 'PBKDF2', false, ['deriveKey']); return crypto.subtle.deriveKey({
    name: 'PBKDF2', salt: new TextEncoder().encode('lendswift-local-draft-v1'), iterations: 120000, hash: 'SHA-256',
  }, material, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
}
export async function encryptDraft(value:unknown) { const iv = crypto.getRandomValues(new Uint8Array(12)); const key = await getKey(); const cipher = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, new TextEncoder().encode(JSON.stringify(value))); return JSON.stringify({ iv: Array.from(iv), cipher: Array.from(new Uint8Array(cipher)) }); }
export async function decryptDraft<T>(payload:string):Promise<T> { const parsed = JSON.parse(payload) as {iv:number[];cipher:number[]}; const key = await getKey(); const plain = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: new Uint8Array(parsed.iv) }, key, new Uint8Array(parsed.cipher)); return JSON.parse(new TextDecoder().decode(plain)) as T; }
