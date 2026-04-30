<script lang="ts">
    import { page } from '$app/stores';
</script>

<div class="min-h-screen bg-white">
    <nav class="border-b bg-white sticky top-0 z-30">
        <div class="max-w-6xl mx-auto px-8 h-16 flex items-center justify-between">
            <a href="/" class="text-xl font-black tracking-tighter text-gray-900">NEXUS<span class="text-blue-600">CART</span></a>
            
            <div class="flex gap-1 bg-gray-100 p-1 rounded-lg">
                <a 
                    href="/checkout-a" 
                    class="px-4 py-1.5 rounded-md text-sm font-medium transition-all {$page.url.pathname === '/checkout-a' ? 'bg-white shadow-sm text-gray-900' : 'text-gray-500 hover:text-gray-700'}"
                >
                    Version A (Redux)
                </a>
                <a 
                    href="/checkout-b" 
                    class="px-4 py-1.5 rounded-md text-sm font-medium transition-all {$page.url.pathname === '/checkout-b' ? 'bg-white shadow-sm text-blue-600 font-bold' : 'text-gray-500 hover:text-gray-700'}"
                >
                    Version B (Runes)
                </a>
            </div>
        </div>
    </nav>

    <main>
        <slot />
    </main>
</div>

<style>
    :global(body) {
        font-family: 'Inter', system-ui, -apple-system, sans-serif;
    }
</style>
