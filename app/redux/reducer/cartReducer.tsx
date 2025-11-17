// /redux/reducer/cartReducer.ts

import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface CartItem {
    id: string | number;
    image: any;
    title: string;
    price: string;
    review: string;
    quantity: number; 
}

interface CartState {
    cart: CartItem[];
}

interface UpdateQuantityPayload {
    id: string | number;
    quantity: number; 
}

export const cartSlice = createSlice({
    name: "cart",
    initialState: {
        cart: [] as CartItem[],
    } as CartState,
    
    reducers:{
        
        addToCart : (state, action: PayloadAction<CartItem>) => {
            const newItem = action.payload;
            const itemInCart = state.cart.find((item) => item.id === newItem.id);

            if(itemInCart){
                itemInCart.quantity += newItem.quantity; 
            }else{
                state.cart.push(newItem); 
            }
        },

        
        removeFromCart:(state, action: PayloadAction<{id: string | number}>) => {
            const removeFromCart = state.cart.filter((item) => item.id !== action.payload.id);
            state.cart = removeFromCart;
        },
        
        // ⭐ ACCIÓN CLAVE: Maneja el incremento y el decremento
        updateCartItemQuantity: (state, action: PayloadAction<UpdateQuantityPayload>) => {
            const { id, quantity } = action.payload;
            const itemInCart = state.cart.find((item) => item.id === id);

            if (itemInCart) {
                // ⭐ LÓGICA DE RESTRICCIÓN: Si la cantidad es 0 o menos, ELIMINA el ítem
                if (quantity <= 0) {
                    const removeFromCart = state.cart.filter((item) => item.id !== id);
                    state.cart = removeFromCart;
                } else {
                    // Si la cantidad es 1 o más, simplemente actualiza
                    itemInCart.quantity = quantity;
                }
            }
        },

        clearCart: (state) => {
            state.cart = [];
        }
    }
});

// ⭐ Exporta la nueva acción 'updateCartItemQuantity'
export const {addToCart,removeFromCart,updateCartItemQuantity, clearCart} = cartSlice.actions;

export default cartSlice.reducer;