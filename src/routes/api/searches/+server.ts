import { json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import { prisma } from '$lib/db';

export const GET: RequestHandler = async ({ url }) => {
  try {
    const site = url.searchParams.get('site');
    const tag = url.searchParams.get('tag');
    const status = url.searchParams.get('status') || 'all';

    const where: any = {
      isActive: true
    };

    if (site) {
      where.site = site;
    }

    if (tag) {
      where.tags = {
        has: tag
      };
    }

    if (status === 'checked') {
      where.lastCheckedAt = {
        not: null
      };
    } else if (status === 'overdue') {
      const sevenDaysAgo = new Date();
      sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
      where.OR = [
        { lastCheckedAt: null },
        { lastCheckedAt: { lt: sevenDaysAgo } }
      ];
    }

    const searches = await prisma.search.findMany({
      where,
      orderBy: [
        { priority: 'desc' },
        { lastCheckedAt: 'asc' },
        { createdAt: 'desc' }
      ]
    });

    return json(searches);
  } catch (error) {
    console.error('Error fetching searches:', error);
    return json({ error: 'Failed to fetch searches' }, { status: 500 });
  }
};

export const POST: RequestHandler = async ({ request }) => {
  try {
    const body = await request.json();
    const { label, site, searchUrl, tags, priority, notes } = body;

    if (!label || !site || !searchUrl) {
      return json({ error: 'Missing required fields' }, { status: 400 });
    }

    const search = await prisma.search.create({
      data: {
        label,
        site,
        searchUrl,
        tags: tags || [],
        priority: priority || 3,
        notes: notes || null
      }
    });

    return json(search, { status: 201 });
  } catch (error) {
    console.error('Error creating search:', error);
    return json({ error: 'Failed to create search' }, { status: 500 });
  }
};

