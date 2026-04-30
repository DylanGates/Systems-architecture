<script lang="ts">
    interface Props {
        product: {
            id: string;
            name: string;
            price: number;
        };
        onAdd: (product: any) => void;
    }

    let { product, onAdd }: Props = $props();

    const formattedPrice = $derived((product.price / 100).toLocaleString('en-US', { 
        style: 'currency', 
        currency: 'USD' 
    }));
</script>

<div class="border rounded-lg p-4 flex flex-col gap-4 shadow-sm hover:shadow-md transition-shadow">
    <div class="h-40 bg-gray-100 rounded flex items-center justify-center text-gray-400">
        Product Image
    </div>
    <div class="flex justify-between items-start">
        <div>
            <h3 class="font-bold text-lg">{product.name}</h3>
            <p class="text-gray-600">{formattedPrice}</p>
        </div>
    </div>
    <button 
        onclick={() => onAdd(product)}
        class="bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition-colors font-medium mt-auto"
    >
        Add to Cart
    </button>
</div>
