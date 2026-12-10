import type { NextRequest } from 'next/server';
import { mapPinsQuerySchema } from '@magobo/shared';
import { ok, withErrorHandling } from '@/server/api-response';
import { parseOrThrow } from '@/server/validate';
import { listMapPins } from '@/server/services/map.service';

export const GET = withErrorHandling(async (request: NextRequest) => {
  const { searchParams } = new URL(request.url);
  const query = parseOrThrow(mapPinsQuerySchema, {
    kind: searchParams.get('kind') ?? undefined,
    city: searchParams.get('city') ?? undefined,
  });
  const map = await listMapPins(query);
  return ok({ map });
});
