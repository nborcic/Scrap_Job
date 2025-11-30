<script lang="ts">
  import { onMount } from 'svelte';
  import SearchCard from '$lib/components/SearchCard.svelte';
  import AddSearchForm from '$lib/components/AddSearchForm.svelte';
  import FilterBar from '$lib/components/FilterBar.svelte';
  import type { Search } from '@prisma/client';

  let searches: Search[] = [];
  let loading = true;
  let showAddForm = false;
  let filters = {
    site: '',
    tag: '',
    status: 'all' // all, checked, overdue
  };

  const fetchSearches = async () => {
    try {
      const params = new URLSearchParams();
      if (filters.site) params.append('site', filters.site);
      if (filters.tag) params.append('tag', filters.tag);
      if (filters.status) params.append('status', filters.status);

      const res = await fetch(`/api/searches?${params}`);
      searches = await res.json();
    } catch (error) {
      console.error('Failed to fetch searches:', error);
    } finally {
      loading = false;
    }
  };

  const handleSearchAdded = () => {
    showAddForm = false;
    fetchSearches();
  };

  const handleSearchUpdated = () => {
    fetchSearches();
  };

  const handleSearchDeleted = () => {
    fetchSearches();
  };

  let filtersInitialized = false;

  onMount(() => {
    fetchSearches();
    filtersInitialized = true;
  });

  $: if (filtersInitialized) {
    fetchSearches();
  }
</script>

<svelte:head>
  <title>Job Search Tracker</title>
</svelte:head>

<div class="min-h-screen bg-gray-50">
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
    <div class="mb-8">
      <h1 class="text-3xl font-bold text-gray-900">Job Search Tracker</h1>
      <p class="mt-2 text-gray-600">
        Track your job searches without violating terms of service
      </p>
    </div>

    <div class="mb-6 flex justify-between items-center">
      <FilterBar bind:filters />
      <button
        on:click={() => (showAddForm = !showAddForm)}
        class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
      >
        {showAddForm ? 'Cancel' : '+ Add Search'}
      </button>
    </div>

    {#if showAddForm}
      <div class="mb-6">
        <AddSearchForm on:added={handleSearchAdded} />
      </div>
    {/if}

    {#if loading}
      <div class="text-center py-12">
        <p class="text-gray-500">Loading searches...</p>
      </div>
    {:else if searches.length === 0}
      <div class="text-center py-12 bg-white rounded-lg shadow">
        <p class="text-gray-500 mb-4">No searches found</p>
        <button
          on:click={() => (showAddForm = true)}
          class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
        >
          Add your first search
        </button>
      </div>
    {:else}
      <div class="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {#each searches as search (search.id)}
          <SearchCard
            {search}
            on:updated={handleSearchUpdated}
            on:deleted={handleSearchDeleted}
          />
        {/each}
      </div>
    {/if}
  </div>
</div>

