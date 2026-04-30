<script lang="ts">
    import { store, addItem, removeItem, updateQuantity, toggleCart, closeCart } from '$lib/features/redux-logic/cartSlice';
    import { useRedux, useDispatch } from '$lib/features/redux-logic/svelteRedux';
    import ProductCard from '$lib/features/checkout/components/ProductCard.svelte';
    import CartDrawer from '$lib/features/checkout/components/CartDrawer.svelte';

    // Bridge Redux to Svelte
    const cartState = useRedux(store, (state) => state.cart);
    const dispatch = useDispatch(store);

    const products = [
        { id: '1', name: 'Premium Wireless Headphones', price: 29900 },
        { id: '2', name: 'Mechanical Keyboard', price: 15000 },
        { id: '3', name: 'Ultra-wide Monitor', price: 49900 },
        { id: '4', name: 'Ergonomic Mouse', price: 8000 }
    ];

    const formattedTotal = $derived(($cartState.total / 100).toLocaleString('en-US', { 
        style: 'currency', 
        currency: 'USD' 
    }));

    // Local computed count for the badge (Redux doesn't give us this "for free" in Svelte without another selector)
    const itemCount = $derived($cartState.items.reduce((sum, item) => sum + item.quantity, 0));
</script>

<div class="max-w-6xl mx-auto p-8">
    <header class="flex justify-between items-center mb-12">
        <div>
            <h1 class="text-4xl font-extrabold text-gray-900 tracking-tight">Version A: Redux Toolkit</h1>
            <p class="text-gray-500 mt-2">The "Enterprise" approach with heavy boilerplate and a React-like bridge.</p>
        </div>
        
        <button 
            onclick={() => dispatch(toggleCart())}
            class="relative bg-white border-2 border-gray-200 p-3 rounded-full hover:border-blue-500 transition-all active:scale-95 group"
        >
            <span class="text-2xl">🛒</span>
            {#if itemCount > 0}
                <span class="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-bold h-5 w-5 rounded-full flex items-center justify-center border-2 border-white">
                    {itemCount}
                </span>
            {/if}
        </button>
    </header>

    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {#each products as product}
            <ProductCard 
                {product} 
                onAdd={(p) => dispatch(addItem({ item: p }))} 
            />
        {/each}
    </div>

    <CartDrawer 
        isOpen={$cartState.isOpen}
        items={$cartState.items}
        total={formattedTotal}
        onClose={() => dispatch(closeCart())}
        onRemove={(id, v) => dispatch(removeItem({ id, variantId: v }))}
        onUpdateQuantity={(id, q, v) => dispatch(updateQuantity({ id, quantity: q, variantId: v }))}
    />

    <footer class="mt-20 p-8 bg-gray-50 rounded-2xl border border-gray-200">
        <h3 class="font-bold text-lg mb-2">Redux Analysis:</h3>
        <ul class="list-disc list-inside space-y-2 text-gray-700">
            <li>Requires a <code class="bg-gray-200 px-1 rounded text-sm">svelteRedux.ts</code> bridge to work.</li>
            <li>Logic is decoupled but requires manual dispatching for every action.</li>
            <li>No fine-grained reactivity out of the box (the whole <code class="bg-gray-200 px-1 rounded text-sm">$cartState</code> object updates).</li>
            <li>Familiar to React devs, but feels "heavy" in a Svelte app.</li>
        </ul>
    </footer>
</div>
