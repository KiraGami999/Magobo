import type { NextRequest } from 'next/server';
import { discoverPeopleSchema } from '@magobo/shared';
import { ok, withErrorHandling } from '@/server/api-response';
import { parseOrThrow } from '@/server/validate';
import { discoverPeople } from '@/server/services/people.service';

export const GET = withErrorHandling(async (request: NextRequest) => {
  const params = Object.fromEntries(request.nextUrl.searchParams.entries());
  const input = parseOrThrow(discoverPeopleSchema, params);
  const result = await discoverPeople(input);
  return ok(result);
});
