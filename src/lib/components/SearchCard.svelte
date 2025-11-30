<script lang="ts">
  import { createEventDispatcher } from 'svelte';
  import { formatDistanceToNow } from 'date-fns';
  import type { Search } from '@prisma/client';

  export let search: Search;

  const dispatch = createEventDispatcher();

  const formatLastChecked = (date: Date | null) => {
    if (!date) return 'Never checked';
    return formatDistanceToNow(date, { addSuffix: true });
  };

  const getStatusColor = () => {
    if (!search.lastCheckedAt) return 'bg-yellow-100 text-yellow-800';
    const daysSince = Math.floor(
      (Date.now() - search.lastCheckedAt.getTime()) / (1000 * 60 * 60 * 24)
    );
    if (daysSince > 7) return 'bg-red-100 text-red-800';
    if (daysSince > 3) return 'bg-orange-100 text-orange-800';
    return 'bg-green-100 text-green-800';
  };

  const handleOpen = () => {
    window.open(search.searchUrl, '_blank');
  };

  const handleCheckIn = async () => {
    try {
      const res = await fetch(`/api/searches/${search.id}/check`, {
        method: 'POST'
      });
      if (res.ok) {
        dispatch('updated');
      }
    } catch (error) {
      console.error('Failed to check in:', error);
    }
  };

  const handleDelete = async () => {
    if (!confirm('Are you sure you want to delete this search?')) return;
    try {
      const res = await fetch(`/api/searches/${search.id}`, {
        method: 'DELETE'
      });
      if (res.ok) {
        dispatch('deleted');
      }
    } catch (error) {
      console.error('Failed to delete:', error);
    }
  };

  const getSiteBadgeColor = (site: string) => {
    const colors: Record<string, string> = {
      finn: 'bg-blue-100 text-blue-800',
      linkedin: 'bg-indigo-100 text-indigo-800',
      indeed: 'bg-purple-100 text-purple-800',
      custom: 'bg-gray-100 text-gray-800'
    };
    return colors[site] || colors.custom;
  };
</script>

<div class="bg-white rounded-lg shadow p-6 hover:shadow-md transition-shadow">
  <div class="flex justify-between items-start mb-3">
    <div class="flex-1">
      <h3 class="text-lg font-semibold text-gray-900 mb-1">{search.label}</h3>
      <span class="inline-block px-2 py-1 text-xs font-medium rounded {getSiteBadgeColor(search.site)}">
        {search.site}
      </span>
    </div>
    <button
      on:click={handleDelete}
      class="text-gray-400 hover:text-red-600 transition-colors"
      title="Delete search"
    >
      <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path
          stroke-linecap="round"
          stroke-linejoin="round"
          stroke-width="2"
          d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
        />
      </svg>
    </button>
  </div>

  {#if search.tags.length > 0}
    <div class="flex flex-wrap gap-1 mb-3">
      {#each search.tags as tag}
        <span class="px-2 py-0.5 text-xs bg-gray-100 text-gray-700 rounded">
          {tag}
        </span>
      {/each}
    </div>
  {/if}

  <div class="mb-4">
    <div class="flex items-center justify-between mb-2">
      <span class="text-sm text-gray-600">Last checked:</span>
      <span class="text-xs px-2 py-1 rounded {getStatusColor()}">
        {formatLastChecked(search.lastCheckedAt)}
      </span>
    </div>
    {#if search.notes}
      <p class="text-sm text-gray-600 mt-2 line-clamp-2">{search.notes}</p>
    {/if}
  </div>

  <div class="flex gap-2">
    <button
      on:click={handleOpen}
      class="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium"
    >
      Open Search
    </button>
    <button
      on:click={handleCheckIn}
      class="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm font-medium"
      title="Mark as checked"
    >
      ✓
    </button>
  </div>

  <div class="mt-3 pt-3 border-t border-gray-200">
    <div class="flex items-center justify-between text-xs text-gray-500">
      <span>Priority: {search.priority}/5</span>
      <span>Created {formatDistanceToNow(search.createdAt, { addSuffix: true })}</span>
    </div>
  </div>
</div>

