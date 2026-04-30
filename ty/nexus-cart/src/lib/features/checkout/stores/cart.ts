import { writable, derived } from "svelte/store";
import { browser } from "$app/environment";

export interface CartItem {
    id: string;
    name: string;
    price: number;
    quantity: number;
    variantId?: string;
}

interface CartState {
    items: CartItem[];
    isOpen: boolean;
    isLoading: boolean;
    error: string | null;
    total: number;
}

const getInitialCartState = (): CartState => ({
    items: [],
    isOpen: false,
    isLoading: false,
    error: null,
    total: 0
});

const STORAGE_KEY = "nexus_cart";

function loadFromLocalStorage(): CartState {
    if (!browser) return getInitialCartState();
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
		if (!raw) return getInitialCartState();
		const parsed = JSON.parse(raw);
		return { ...getInitialCartState(), items: parsed.items || [] };
    } catch (e) {
        console.error("Failed to load cart from localStorage", e);
        return getInitialCartState();
    }
}

function createCartStore() {
	const { subscribe, set, update } = writable<CartState>(loadFromLocalStorage());

	subscribe((state) => {
		if (browser) {
			localStorage.setItem(STORAGE_KEY, JSON.stringify({ items: state.items }));
		}
	});

	return {
		subscribe,

		addItem: (item: Omit<CartItem, 'quantity'>, quantity = 1) => {
			update((state) => {
				const existing = state.items.find((i) => i.id === item.id && i.variantId === item.variantId);
				if (existing) {
					return {
						...state,
						items: state.items.map((i) =>
							i.id === item.id && i.variantId === item.variantId
								? { ...i, quantity: i.quantity + quantity }
								: i
						)
					};
				}
				return { ...state, items: [...state.items, { ...item, quantity }] };
			});
		},

		removeItem: (id: string, variantId?: string) => {
			update((state) => ({
				...state,
				items: state.items.filter((i) => !(i.id === id && i.variantId === variantId))
			}));
		},

		updateQuantity: (id: string, quantity: number, variantId?: string) => {
			if (quantity < 1) {
				update((state) => ({
					...state,
					items: state.items.filter((i) => !(i.id === id && i.variantId === variantId))
				}));
				return;
			}
			update((state) => ({
				...state,
				items: state.items.map((i) =>
					i.id === id && i.variantId === variantId ? { ...i, quantity } : i
				)
			}));
		},

		clearCart: () => update((state) => ({ ...state, items: [] })),

		toggleCart: () => update((state) => ({ ...state, isOpen: !state.isOpen })),
		openCart: () => update((state) => ({ ...state, isOpen: true })),
		closeCart: () => update((state) => ({ ...state, isOpen: false })),

		setLoading: (isLoading: boolean) => update((state) => ({ ...state, isLoading })),
		setError: (error: string | null) => update((state) => ({ ...state, error })),

		reset: () => set(getInitialCartState())
	};
}

export const cart = createCartStore();

export const cartItemCount = derived(cart, ($cart) =>
	$cart.items.reduce((sum, item) => sum + item.quantity, 0)
);

export const cartTotal = derived(cart, ($cart) =>
	$cart.items.reduce((sum, item) => sum + item.price * item.quantity, 0)
);

export const cartTotalFormatted = derived(cartTotal, ($total) =>
	($total / 100).toLocaleString('en-US', { style: 'currency', currency: 'USD' })
);

export const isCartEmpty = derived(cart, ($cart) => $cart.items.length === 0);