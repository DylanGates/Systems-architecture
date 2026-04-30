<script lang="ts">
    interface Props {
        onSearch: (query: string) => void;
    }

    let { onSearch }: Props = $props();
    let query = $state("");

    // Debounce search
    $effect(() => {
        const timeout = setTimeout(() => {
            onSearch(query);
        }, 300);
        return () => clearTimeout(timeout);
    });
</script>

<div class="relative w-full max-w-xl mx-auto">
    <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400 text-lg">
        🔍
    </div>
    <input
        type="text"
        bind:value={query}
        placeholder="Search products (Simulating Postgres FTS/Trigram)..."
        class="block w-full pl-10 pr-3 py-4 border border-gray-200 rounded-2xl leading-5 bg-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all shadow-sm"
    />
</div>
