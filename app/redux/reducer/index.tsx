import { combineReducers } from 'redux';
import drawerReducer from './drawerReducer';
import cartReducer from './cartReducer';
import wishListReducer from './wishListReducer';
// IMPORTAR el nuevo orderReducer
import orderReducer from './orderReducer'; 

const rootReducer = combineReducers({
    drawer: drawerReducer,
    cart: cartReducer,
    wishList : wishListReducer,
    //  AÑADIR el nuevo reducer de órdenes
    order: orderReducer, 
});

export default rootReducer;