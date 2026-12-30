import { llmsIndex } from '@/lib/llms';

export const dynamic = 'force-static';

export const GET = () => new Response(llmsIndex());
