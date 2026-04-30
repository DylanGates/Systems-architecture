<script lang="ts">
    import { fade } from 'svelte/transition';

    interface Props {
        items: any[];
    }

    let { items }: Props = $props();
    let show = $state(false);

    // Trigger visual indicator on item change
    $effect(() => {
        if (items.length > 0) {
            show = true;
            const timeout = setTimeout(() => show = false, 2000);
            return () => clearTimeout(timeout);
        }
    });
</script>

{#if show}
    <div 
        transition:fade
        class="fixed bottom-8 left-8 bg-gray-900 text-white px-4 py-2 rounded-full text-xs font-bold tracking-widest flex items-center gap-2 shadow-xl z-50 border border-white/10"
    >
        <span class="h-2 w-2 bg-green-500 rounded-full animate-pulse"></span>
        LOCALSTORAGE SYNCED
    </div>
{/if}
