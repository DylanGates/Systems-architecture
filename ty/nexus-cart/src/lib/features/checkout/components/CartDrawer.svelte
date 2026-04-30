<script lang="ts">
    import { fly, fade } from 'svelte/transition';

    interface Props {
        isOpen: boolean;
        items: any[];
        total: string;
        onClose: () => void;
        onRemove: (id: string, variantId?: string) => void;
        onUpdateQuantity: (id: string, quantity: number, variantId?: string) => void;
    }

    let { 
        isOpen, 
        items, 
        total, 
        onClose, 
        onRemove, 
        onUpdateQuantity 
    }: Props = $props();
</script>

{#if isOpen}
    <!-- Backdrop -->
    <!-- svelte-ignore a11y_click_events_have_key_events -->
    <!-- svelte-ignore a11y_no_static_element_interactions -->
    <div 
        transition:fade={{ duration: 200 }}
        onclick={onClose}
        class="fixed inset-0 bg-black/50 z-40 backdrop-blur-sm"
    ></div>

    <!-- Drawer -->
    <div 
        transition:fly={{ x: 400, duration: 300 }}
        class="fixed right-0 top-0 h-full w-full max-w-md bg-white shadow-2xl z-50 flex flex-col"
    >
        <div class="p-4 border-b flex justify-between items-center bg-gray-50">
            <h2 class="text-xl font-bold">Your Cart</h2>
            <button onclick={onClose} class="text-2xl hover:text-red-500 transition-colors">&times;</button>
        </div>

        <div class="flex-1 overflow-y-auto p-4">
            {#if items.length === 0}
                <div class="h-full flex flex-col items-center justify-center text-gray-400 gap-4">
                    <span class="text-6xl">🛒</span>
                    <p class="text-lg">Your cart is empty</p>
                </div>
            {:else}
                <div class="flex flex-col gap-6">
                    {#each items as item (item.id + (item.variantId || ''))}
                        <div class="flex gap-4 border-b pb-4">
                            <div class="w-20 h-20 bg-gray-100 rounded flex-shrink-0 flex items-center justify-center text-xs text-gray-400">
                                Item
                            </div>
                            <div class="flex-1">
                                <h4 class="font-bold">{item.name}</h4>
                                <p class="text-sm text-gray-500">{(item.price / 100).toLocaleString('en-US', { style: 'currency', currency: 'USD' })}</p>
                                
                                <div class="flex items-center gap-3 mt-2">
                                    <div class="flex items-center border rounded-md">
                                        <button 
                                            onclick={() => onUpdateQuantity(item.id, item.quantity - 1, item.variantId)}
                                            class="px-2 py-1 hover:bg-gray-100 disabled:opacity-50"
                                            disabled={item.quantity <= 1}
                                        >-</button>
                                        <span class="px-2 min-w-[2rem] text-center text-sm">{item.quantity}</span>
                                        <button 
                                            onclick={() => onUpdateQuantity(item.id, item.quantity + 1, item.variantId)}
                                            class="px-2 py-1 hover:bg-gray-100"
                                        >+</button>
                                    </div>
                                    <button 
                                        onclick={() => onRemove(item.id, item.variantId)}
                                        class="text-xs text-red-500 hover:underline"
                                    >Remove</button>
                                </div>
                            </div>
                        </div>
                    {/each}
                </div>
            {/if}
        </div>

        <div class="p-6 border-t bg-gray-50">
            <div class="flex justify-between items-center mb-6">
                <span class="text-gray-600 font-medium">Subtotal</span>
                <span class="text-2xl font-bold">{total}</span>
            </div>
            <button 
                class="w-full bg-blue-600 text-white py-4 rounded-xl font-bold text-lg hover:bg-blue-700 transition-all active:scale-[0.98] disabled:bg-gray-300 shadow-lg shadow-blue-200"
                disabled={items.length === 0}
            >
                Checkout
            </button>
        </div>
    </div>
{/if}
