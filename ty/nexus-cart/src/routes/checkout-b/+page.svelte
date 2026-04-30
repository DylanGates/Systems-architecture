<script lang="ts">
    import { cart } from '$lib/features/checkout/stores/cart';
    import ProductCard from '$lib/features/checkout/components/ProductCard.svelte';
    import CartDrawer from '$lib/features/checkout/components/CartDrawer.svelte';
    import SearchBar from '$lib/features/checkout/components/SearchBar.svelte';
    import PersistenceIndicator from '$lib/features/checkout/components/PersistenceIndicator.svelte';

    const allProducts = [
        { id: '1', name: 'Premium Wireless Headphones', price: 29900 },
        { id: '2', name: 'Mechanical Keyboard', price: 15000 },
        { id: '3', name: 'Ultra-wide Monitor', price: 49900 },
        { id: '4', name: 'Ergonomic Mouse', price: 8000 }
    ];

    let searchQuery = $state("");
    const filteredProducts = $derived(
        searchQuery 
            ? allProducts.filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()))
            : allProducts
    );
</script>

<div class="max-w-6xl mx-auto p-8">
    <header class="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
        <div>
            <h1 class="text-4xl font-extrabold text-blue-600 tracking-tight">Version B: Svelte 5 Runes</h1>
            <p class="text-gray-500 mt-2">Native "Signal-like" reactivity. No boilerplate, no selectors, just pure JS objects.</p>
        </div>
        
        <button 
            onclick={() => cart.toggleCart()}
            class="relative bg-white border-2 border-blue-200 p-3 rounded-full hover:border-blue-500 transition-all active:scale-95 group shadow-sm shadow-blue-50"
        >
            <span class="text-2xl text-blue-600">🛒</span>
            {#if cart.totalCount > 0}
                <span class="absolute -top-1 -right-1 bg-blue-600 text-white text-[10px] font-bold h-5 w-5 rounded-full flex items-center justify-center border-2 border-white">
                    {cart.totalCount}
                </span>
            {/if}
        </button>
    </header>

    <div class="mb-12">
        <SearchBar onSearch={(q) => searchQuery = q} />
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {#each filteredProducts as product (product.id)}
            <ProductCard 
                {product} 
                onAdd={(p) => cart.addItem(p)} 
            />
        {/each}
    </div>

    <CartDrawer 
        isOpen={cart.isOpen}
        items={cart.items}
        total={cart.formattedTotal}
        onClose={() => cart.closeCart()}
        onRemove={(id, v) => cart.removeItem(id, v)}
        onUpdateQuantity={(id, q, v) => cart.updateQuantity(id, q, v)}
    />

    <PersistenceIndicator items={cart.items} />

    <footer class="mt-20 p-8 bg-blue-50 rounded-2xl border border-blue-100">
        <h3 class="font-bold text-lg text-blue-900 mb-2">Svelte 5 Runes Analysis:</h3>
        <ul class="list-disc list-inside space-y-2 text-blue-800">
            <li>Zero boilerplate. Direct access to <code class="bg-white/50 px-1 rounded text-sm">cart.items</code> and <code class="bg-white/50 px-1 rounded text-sm">cart.addItem()</code>.</li>
            <li>No "dispatch" or "actions" — just calling class methods.</li>
            <li><strong>Fine-grained reactivity:</strong> Changing a quantity only re-renders the specific text node for that quantity.</li>
            <li>Automatically "Zustand-like" but built into the core language.</li>
        </ul>
    </footer>
</div>
