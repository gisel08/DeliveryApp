import { createSlice, PayloadAction } from '@reduxjs/toolkit';

// Define una interfaz base para tus ítems del carrito para mejorar el tipado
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

export const cartSlice = createSlice({
    name: "cart",
    // Usa los tipos definidos
    initialState: {
        cart: [] as CartItem[], // Inicializa el array con el tipo
    } as CartState,
    
    reducers:{
        // ⭐ FUNCIÓN CORREGIDA: Usa la cantidad enviada desde ProductDetails
        addToCart : (state, action: PayloadAction<CartItem>) => {
            const newItem = action.payload;
            
            // 1. Busca el ítem existente
            const itemInCart = state.cart.find((item) => item.id === newItem.id);

            if(itemInCart){
                // 2. Si existe, SUMA la cantidad que el usuario seleccionó (ej: 3)
                // Si el itemInCart tenía 1 y el newItem trae 3, ahora tendrá 4.
                itemInCart.quantity += newItem.quantity; 
            }else{
                // 3. Si no existe, lo añade con la cantidad seleccionada (ej: 3)
                state.cart.push(newItem); // newItem ya trae la cantidad correcta (ej: 3)
            }
        },

        // Las siguientes funciones ya están bien para su propósito:

        removeFromCart:(state, action: PayloadAction<{id: string | number}>) => {
            const removeFromCart = state.cart.filter((item) => item.id !== action.payload.id);
            state.cart = removeFromCart;
        },
        
        incrementQuantity : (state, action: PayloadAction<{id: string | number}>) => {
            const itemInCart = state.cart.find((item) => item.id === action.payload.id);
            if(itemInCart){
                itemInCart.quantity++;
            }
        },
        
        decrementQuantity : (state, action: PayloadAction<{id: string | number}>) => {
            const itemInCart = state.cart.find((item) => item.id === action.payload.id);
            if(itemInCart){
                if(itemInCart.quantity === 1){
                    // Si llega a 1, lo remueve del carrito
                    const removeFromCart = state.cart.filter((item) => item.id !== action.payload.id);
                    state.cart = removeFromCart;
                }else{
                    // Si es mayor a 1, decrementa
                    itemInCart.quantity--;
                }
            }
        }
    }
});

export const {addToCart,removeFromCart,incrementQuantity,decrementQuantity} = cartSlice.actions;

export default cartSlice.reducer;