// FREK® Schema Validation — v0.4
// Zod (JS) — pour intégration Node.js / navigateur
// Usage : import { FrekSchema } from './frek-schema-v0.4.zod.js'

import { z } from 'zod';

const FrekIdRegex = /^FREK-\d{4}-[A-Z]{2}-\d{3,6}$/;

export const FrekSchema = z.object({
  frek_version:     z.literal("0.4"),
  frek_id:          z.string().regex(FrekIdRegex, "Format attendu : FREK-YYYY-XX-NNN"),
  title:            z.string().min(1),
  artist:           z.string().min(1),
  date:             z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Format ISO 8601 requis"),
  duration_seconds: z.number().int().positive(),
  venue:            z.string().optional(),
  context:          z.enum(["live", "studio", "radio", "stream", "podcast", "compilation"]),
  tracklist:        z.array(z.object({
    position:   z.number().int().positive(),
    title:      z.string(),
    artist:     z.string(),
    isrc:       z.string().optional(),
    start_time: z.string().regex(/^\d{2}:\d{2}:\d{2}$/).optional(),
  })).optional(),
  fingerprint: z.object({
    method:    z.enum(["sha256-fft-rms-zcr", "sha256-raw"]),
    value:     z.string().length(64),
    algorithm: z.string(),
    sample_rate: z.number().optional(),
    fft_size:    z.number().optional(),
  }),
  timestamp: z.object({
    captured_at: z.string().datetime(),
    timezone:    z.string(),
    source:      z.enum(["device", "ntp", "tsa"]),
    tsa_url:     z.string().url().optional(),
  }),
  operator: z.object({
    name:    z.string(),
    role:    z.enum(["dj", "producer", "label", "venue", "platform"]),
    contact: z.string().optional(),
  }),
  signature: z.object({
    method:    z.enum(["sha256-self", "pgp", "ed25519"]),
    value:     z.string(),
    public_key: z.string().optional(),
  }).optional(),
  geo: z.object({
    country: z.string().length(2),
    city:    z.string().optional(),
    coords:  z.tuple([z.number(), z.number()]).optional(),
  }).optional(),
});

export function validateFrek(json) {
  const result = FrekSchema.safeParse(json);
  return {
    valid: result.success,
    errors: result.success ? [] : result.error.issues,
  };
}
