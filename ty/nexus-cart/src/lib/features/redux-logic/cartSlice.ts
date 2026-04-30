import { createSlice, createAsyncThunk, type PayloadAction } from '@reduxjs/toolkit';
import { configureStore } from '@reduxjs/toolkit';
import type { TypedUseSelectorHook } from 'react-redux';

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

const initialState: CartState = {
    items: [],
    isOpen: false,
    isLoading: false,
    error: null,
    total: 0
};

export const submitCheckout = createAsyncThunk(
    'cart/submitCheckout',
    async (_, { getState, rejectWithValue }) => {
        try {
            const state = getState() as { cart: CartState };
			const response = await fetch('/api/checkout', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({ items: state.cart.items })
			});
			if (!response.ok) throw new Error('Checkout failed');
			return await response.json();
        } catch (error) {
            return rejectWithValue('Failed to submit checkout');
        }
    }
);

const cartSlice = createSlice({
    name: 'cart',
    initialState,
    reducers: {
        addItem: (state, action: PayloadAction<{ item: Omit<CartItem, 'quantity'>; quantity?: number }>) => {
            const { item, quantity = 1 } = action.payload;
            const existing = state.items.find(i => i.id === item.id && i.variantId === item.variantId);
            if (existing) {
                existing.quantity += quantity;
            } else {
                state.items.push({ ...item, quantity });
            }
        },
        removeItem: (state, action: PayloadAction<{ id: string; variantId?: string }>) => {
            const { id, variantId } = action.payload;
            state.items = state.items.filter(i => !(i.id === id && i.variantId === variantId));
        },
        updateQuantity: (state, action: PayloadAction<{ id: string; variantId?: string; quantity: number }>) => {
            const { id, variantId, quantity } = action.payload;
            const item = state.items.find(i => i.id === id && i.variantId === variantId);
            if (item) {
                item.quantity = quantity;
            }
        },
        clearCart: (state) => {
            state.items = [];
        },
        toggleCart: (state) => {
            state.isOpen = !state.isOpen;
        },
        openCart: (state) => {
            state.isOpen = true;
        },
        closeCart: (state) => {
            state.isOpen = false;
        }
    },
    extraReducers: (builder) => {
        builder
            .addCase(submitCheckout.pending, (state) => {
                state.isLoading = true;
                state.error = null;
            })
            .addCase(submitCheckout.fulfilled, (state) => {
                state.isLoading = false;
                state.items = [];
            })
            .addCase(submitCheckout.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.payload as string;
            });
    }
});

export const { addItem, removeItem, updateQuantity, clearCart, toggleCart, openCart, closeCart } = cartSlice.actions;

export const store = configureStore({
	reducer: {
		cart: cartSlice.reducer
	},
    devTools: typeof window !== 'undefined'
});

export default cartSlice.reducer;

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;