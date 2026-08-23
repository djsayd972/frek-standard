// FREK® Schema Validation — v0.4
// Zod (JS) — pour intégration Node.js / navigateur
// Usage : import { FrekSchema } from './frek-schema-v0.4.zod.js'

import { z } from 'zod';

const MixIdRegex = /^FREK-[0-9]{4}-[A-Z]{2}-[0-9]{3,}(-[a-f0-9]{8})?$/;
const TerritoryRegex = /^[A-Z]{2}$/;
const IsrcRegex = /^[A-Z]{2}[A-Z0-9]{3}[0-9]{7}$/;
const TimecodeRegex = /^[0-9]{2}:[0-9]{2}:[0-9]{2}$/;
const FingerprintRegex = /^frek:fp:[a-f0-9]{32,64}$/;
const FingerprintLayerRegex = /^frek:fp:(low|mid|high|rhy):[a-f0-9]{16,64}$/;
const SignatureRegex = /^ed25519:[a-f0-9]{128}$/;
const PublicKeyRegex = /^frek:pk:[a-f0-9]{64}$/;

const PublicKey = z.string().regex(PublicKeyRegex, 'Format attendu : frek:pk:[64 hex chars]');
const Signature = z.string().regex(SignatureRegex, 'Format attendu : ed25519:[128 hex chars]');

export const FrekSchema = z.object({
  frek_version: z.literal('0.4'),
  mix_id: z.string().regex(MixIdRegex, 'Format attendu : FREK-YYYY-XX-NNN[-xxxxxxxx]'),
  created_at: z.string().datetime(),
  artist: z.object({
    name: z.string(),
    legal_name: z.string().optional(),
    territory: z.string().regex(TerritoryRegex).optional(),
    sacem_id: z.string().optional(),
    adami_id: z.string().optional(),
    public_key: PublicKey.optional(),
    signature: Signature.optional(),
  }).strict(),
  event: z.object({
    name: z.string(),
    date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Format attendu : YYYY-MM-DD'),
    location: z.string().optional(),
    city: z.string().optional(),
    country: z.string().regex(TerritoryRegex).optional(),
    gps: z.object({
      lat: z.number().optional(),
      lng: z.number().optional(),
      accuracy_m: z.number().optional(),
    }).strict().optional(),
    organizer: z.object({
      name: z.string().optional(),
      public_key: PublicKey.optional(),
      signature: Signature.optional(),
      signed_at: z.string().datetime().optional(),
    }).strict().optional(),
  }).strict(),
  tracklist: z.array(z.object({
    position: z.number().int().min(1),
    title: z.string(),
    artist: z.string(),
    label: z.string().optional(),
    isrc: z.string().regex(IsrcRegex).optional(),
    timestamp_in_mix: z.string().regex(TimecodeRegex).optional(),
  }).strict()).min(1),
  audio_fingerprint: z.string().regex(FingerprintRegex),
  fingerprint_layers: z.object({
    fp_low: z.string().regex(FingerprintLayerRegex).optional(),
    fp_mid: z.string().regex(FingerprintLayerRegex).optional(),
    fp_high: z.string().regex(FingerprintLayerRegex).optional(),
    fp_rhythm: z.string().regex(FingerprintLayerRegex).optional(),
  }).strict().optional(),
  duration: z.number().int().optional(),
  bpm: z.number().optional(),
  genre: z.array(z.string()).optional(),
  proof_level: z.enum(['strong', 'standard', 'weak']).default('standard').optional(),
  capture_device: z.enum(['frek_node', 'frek_go_mobile', 'frek_go_web', 'external_recorder']).optional(),
  ambient_fingerprint: z.string().optional(),
  room_signature: z.object({
    rt60_ms: z.number().optional(),
    resonance_hz: z.array(z.number()).optional(),
  }).strict().optional(),
  rfc3161_token: z.string().optional(),
  bitcoin_anchor: z.object({
    txid: z.string().regex(/^[a-f0-9]{64}$/).optional(),
    block_height: z.number().int().optional(),
    timestamp: z.string().datetime().optional(),
  }).strict().optional(),
  external_refs: z.array(z.object({
    url: z.string().url().optional(),
    type: z.enum(['social_post', 'photo', 'video', 'article', 'other']).optional(),
    timestamp: z.string().datetime().optional(),
  }).strict()).optional(),
  operator: z.object({
    name: z.string().optional(),
    level: z.enum(['novice', 'confirmed', 'certified']).optional(),
    public_key: PublicKey.optional(),
  }).strict().optional(),
  jurisdiction: z.string().default('WIPO-CAM').optional(),
  signature: Signature,
  public_key: PublicKey,
}).strict();

export function validateFrek(json) {
  const result = FrekSchema.safeParse(json);
  return {
    valid: result.success,
    errors: result.success ? [] : result.error.issues,
  };
}
