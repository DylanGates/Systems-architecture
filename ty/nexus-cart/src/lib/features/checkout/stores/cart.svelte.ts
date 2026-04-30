import { browser } from "$app/environment";

export interface CartItem {
    id: string;
    name: string;
    price: number;
    quantity: number;
    variantId?: string;
}

const STORAGE_KEY = "nexus_cart_v2";

class CartStore {
    items = $state<CartItem[]>([]);
    isOpen = $state(false);
    isLoading = $state(false);
    error = $state<string | null>(null);

    // Derived values (Runes equivalent of derived stores)
    totalCount = $derived(this.items.reduce((sum, item) => sum + item.quantity, 0));
    totalPrice = $derived(this.items.reduce((sum, item) => sum + item.price * item.quantity, 0));
    formattedTotal = $derived((this.totalPrice / 100).toLocaleString('en-US', { style: 'currency', currency: 'USD' }));
    isEmpty = $derived(this.items.length === 0);

    constructor() {
        if (browser) {
            const raw = localStorage.getItem(STORAGE_KEY);
            if (raw) {
                try {
                    const parsed = JSON.parse(raw);
                    this.items = parsed.items || [];
                } catch (e) {
                    console.error("Failed to load cart", e);
                }
            }

            // Effect to persist changes
            $effect.root(() => {
                $effect(() => {
                    localStorage.setItem(STORAGE_KEY, JSON.stringify({ items: this.items }));
                });
            });
        }
    }

    addItem(item: Omit<CartItem, 'quantity'>, quantity = 1) {
        const existing = this.items.find((i) => i.id === item.id && i.variantId === item.variantId);
        if (existing) {
            existing.quantity += quantity;
        } else {
            this.items.push({ ...item, quantity });
        }
    }

    removeItem(id: string, variantId?: string) {
        this.items = this.items.filter((i) => !(i.id === id && i.variantId === variantId));
    }

    updateQuantity(id: string, quantity: number, variantId?: string) {
        if (quantity < 1) {
            this.removeItem(id, variantId);
            return;
        }
        const item = this.items.find((i) => i.id === id && i.variantId === variantId);
        if (item) {
            item.quantity = quantity;
        }
    }

    clearCart() {
        this.items = [];
    }

    toggleCart() {
        this.isOpen = !this.isOpen;
    }

    openCart() {
        this.isOpen = true;
    }

    closeCart() {
        this.isOpen = false;
    }

    setLoading(loading: boolean) {
        this.isLoading = loading;
    }

    setError(err: string | null) {
        this.error = err;
    }

    reset() {
        this.items = [];
        this.isOpen = false;
        this.isLoading = false;
        this.error = null;
    }
}

export const cart = new CartStore();
