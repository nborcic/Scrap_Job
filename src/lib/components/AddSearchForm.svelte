<script lang="ts">
  import { createEventDispatcher } from 'svelte';

  const dispatch = createEventDispatcher();

  let label = '';
  let site = 'finn';
  let searchUrl = '';
  let tags = '';
  let priority = 3;
  let notes = '';
  let submitting = false;

  const sites = [
    { value: 'finn', label: 'FINN.no' },
    { value: 'linkedin', label: 'LinkedIn' },
    { value: 'indeed', label: 'Indeed' },
    { value: 'custom', label: 'Other' }
  ];

  const handleSubmit = async (e: SubmitEvent) => {
    e.preventDefault();
    submitting = true;

    try {
      const tagArray = tags
        .split(',')
        .map((t) => t.trim())
        .filter((t) => t.length > 0);

      const res = await fetch('/api/searches', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          label,
          site,
          searchUrl,
          tags: tagArray,
          priority,
          notes: notes || null
        })
      });

      if (res.ok) {
        // Reset form
        label = '';
        site = 'finn';
        searchUrl = '';
        tags = '';
        priority = 3;
        notes = '';
        dispatch('added');
      } else {
        const error = await res.json();
        alert(error.message || 'Failed to add search');
      }
    } catch (error) {
      console.error('Failed to add search:', error);
      alert('Failed to add search');
    } finally {
      submitting = false;
    }
  };
</script>

<div class="bg-white rounded-lg shadow p-6">
  <h2 class="text-xl font-semibold mb-4">Add New Search</h2>
  <form on:submit={handleSubmit}>
    <div class="space-y-4">
      <div>
        <label for="label" class="block text-sm font-medium text-gray-700 mb-1">
          Label *
        </label>
        <input
          id="label"
          type="text"
          bind:value={label}
          required
          class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          placeholder="e.g., FINN: Junior web dev Oslo"
        />
      </div>

      <div class="grid grid-cols-2 gap-4">
        <div>
          <label for="site" class="block text-sm font-medium text-gray-700 mb-1">
            Site *
          </label>
          <select
            id="site"
            bind:value={site}
            required
            class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          >
            {#each sites as s}
              <option value={s.value}>{s.label}</option>
            {/each}
          </select>
        </div>

        <div>
          <label for="priority" class="block text-sm font-medium text-gray-700 mb-1">
            Priority (1-5)
          </label>
          <input
            id="priority"
            type="number"
            min="1"
            max="5"
            bind:value={priority}
            class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>
      </div>

      <div>
        <label for="searchUrl" class="block text-sm font-medium text-gray-700 mb-1">
          Search URL *
        </label>
        <input
          id="searchUrl"
          type="url"
          bind:value={searchUrl}
          required
          class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          placeholder="https://www.finn.no/job/..."
        />
        <p class="mt-1 text-xs text-gray-500">
          Copy the full URL from your browser after performing a search
        </p>
      </div>

      <div>
        <label for="tags" class="block text-sm font-medium text-gray-700 mb-1">
          Tags (comma-separated)
        </label>
        <input
          id="tags"
          type="text"
          bind:value={tags}
          class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          placeholder="junior, web, oslo, remote"
        />
      </div>

      <div>
        <label for="notes" class="block text-sm font-medium text-gray-700 mb-1">
          Notes
        </label>
        <textarea
          id="notes"
          bind:value={notes}
          rows="3"
          class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          placeholder="Additional notes about this search..."
        />
      </div>
    </div>

    <div class="mt-6 flex justify-end gap-3">
      <button
        type="submit"
        disabled={submitting}
        class="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
      >
        {submitting ? 'Adding...' : 'Add Search'}
      </button>
    </div>
  </form>
</div>

