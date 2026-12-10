import { z } from 'zod';

export const mapPinsQuerySchema = z.object({
  kind: z.enum(['all', 'people', 'gigs']).default('all'),
  city: z.string().trim().max(120).optional(),
});

export type MapPinsQuery = z.infer<typeof mapPinsQuerySchema>;
