<script lang="ts">
  export let filters: {
    site: string;
    tag: string;
    status: string;
  };
</script>

<div class="flex flex-wrap gap-3 items-center">
  <div>
    <select
      bind:value={filters.site}
      class="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
    >
      <option value="">All Sites</option>
      <option value="finn">FINN</option>
      <option value="linkedin">LinkedIn</option>
      <option value="indeed">Indeed</option>
      <option value="custom">Other</option>
    </select>
  </div>

  <div>
    <input
      type="text"
      bind:value={filters.tag}
      placeholder="Filter by tag..."
      class="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
    />
  </div>

  <div>
    <select
      bind:value={filters.status}
      class="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
    >
      <option value="all">All Status</option>
      <option value="checked">Recently Checked</option>
      <option value="overdue">Overdue</option>
    </select>
  </div>

  {#if filters.site || filters.tag || filters.status !== 'all'}
    <button
      on:click={() => {
        filters.site = '';
        filters.tag = '';
        filters.status = 'all';
      }}
      class="px-3 py-2 text-sm text-gray-600 hover:text-gray-900"
    >
      Clear filters
    </button>
  {/if}
</div>

