import { json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import { prisma } from '$lib/db';

export const POST: RequestHandler = async ({ params }) => {
  try {
    const search = await prisma.search.update({
      where: { id: params.id },
      data: {
        lastCheckedAt: new Date()
      }
    });

    return json(search);
  } catch (error) {
    console.error('Error checking in search:', error);
    return json({ error: 'Failed to check in search' }, { status: 500 });
  }
};

