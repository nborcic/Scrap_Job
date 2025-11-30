import { json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import { prisma } from '$lib/db';

export const GET: RequestHandler = async ({ params }) => {
  try {
    const search = await prisma.search.findUnique({
      where: { id: params.id }
    });

    if (!search) {
      return json({ error: 'Search not found' }, { status: 404 });
    }

    return json(search);
  } catch (error) {
    console.error('Error fetching search:', error);
    return json({ error: 'Failed to fetch search' }, { status: 500 });
  }
};

export const DELETE: RequestHandler = async ({ params }) => {
  try {
    await prisma.search.update({
      where: { id: params.id },
      data: { isActive: false }
    });

    return json({ success: true });
  } catch (error) {
    console.error('Error deleting search:', error);
    return json({ error: 'Failed to delete search' }, { status: 500 });
  }
};

export const PATCH: RequestHandler = async ({ params, request }) => {
  try {
    const body = await request.json();
    const { label, site, searchUrl, tags, priority, notes } = body;

    const search = await prisma.search.update({
      where: { id: params.id },
      data: {
        ...(label && { label }),
        ...(site && { site }),
        ...(searchUrl && { searchUrl }),
        ...(tags && { tags }),
        ...(priority && { priority }),
        ...(notes !== undefined && { notes })
      }
    });

    return json(search);
  } catch (error) {
    console.error('Error updating search:', error);
    return json({ error: 'Failed to update search' }, { status: 500 });
  }
};

