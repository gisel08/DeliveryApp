import { createSlice, PayloadAction } from '@reduxjs/toolkit';

// --- INTERFACES ---
// Interfaz para un artículo de la orden (puede ser más simple o incluir el array de ítems)
interface OrderItem {
    id: string;
    image: any;
    title: string;
    price: string; // Precio total de la orden (para mostrar en la tarjeta)
    review: string;
    btntitel: string;
    items: any[]; // Detalles de los productos individuales comprados
}

// Interfaz para el estado de las órdenes
interface OrderState {
    pendingOrders: OrderItem[];
    completedOrders: OrderItem[];
}

// --- ESTADO INICIAL ---
const initialState: OrderState = {
    pendingOrders: [],
    completedOrders: [],
};

// --- SLICE DE ÓRDENES ---
const orderSlice = createSlice({
    name: 'order',
    initialState,
    reducers: {
        // Acción para agregar una nueva orden pendiente (usada en Checkout)
        addOrder: (state, action: PayloadAction<OrderItem>) => {
            // Añade la nueva orden al inicio de la lista de pendientes
            state.pendingOrders.unshift(action.payload); 
        },
        
        // Acción para mover una orden de pendiente a completada (opcional, para cuando el delivery finalice)
        completeOrder: (state, action: PayloadAction<string>) => {
            const orderIdToComplete = action.payload;
            const index = state.pendingOrders.findIndex(order => order.id === orderIdToComplete);
            
            if (index !== -1) {
                // Mueve la orden del array de pendientes al array de completadas
                const [completedOrder] = state.pendingOrders.splice(index, 1);
                state.completedOrders.push(completedOrder);
            }
        },
    },
});

export const { addOrder, completeOrder } = orderSlice.actions;

export default orderSlice.reducer;