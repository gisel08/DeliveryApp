// Archivo: RootStackParamList.ts

import { NavigatorScreenParams } from "@react-navigation/native";
import { BottomTabParamList } from "./BottomTabParamList";

// --- ESTRUCTURA DEL ÍTEM DEL CARRITO/PRODUCTO ---
type CartItemForCheckout = {
    id: number | string; 
    title: string;
    price: string;
    quantity?: number;
    image: any;
    review: string;
};

// --- ESTRUCTURA DE LA ORDEN ---
export interface OrderItem {
    id: string;
    image: any;
    title: string;
    price: string; // Precio total de la orden
    review: string;
    btntitel?: string; 
    items?: CartItemForCheckout[]; 
}

// ⭐⭐⭐ AJUSTE CLAVE: AGREGAR PARÁMETROS DE FILTRO A 'Home' ⭐⭐⭐
export type RootStackParamList = {
    DrawerNavigation: NavigatorScreenParams<BottomTabParamList>;
    Damo: undefined;
    ChooseLanguage: undefined;
    SignUp: undefined;
    SignIn: undefined;
    Onbording: undefined;
    Login: undefined;
    Register: undefined;
    ForgatPassword: undefined;
    EnterCode: undefined;
    EmailVerify: undefined;
    NewPassword: undefined;
    ResetPassword: undefined;
    Settings: undefined;
    ChangePassword: undefined;
    TwoStepAuthentication: undefined;
    BottomNavigation: undefined;
    SingleChat: undefined;
    Chat: undefined;
    Support: undefined;
    History: undefined;
    Verification: undefined;
    Call: undefined;
    EditProfile: undefined;
    WriteReview: undefined;
    Trackorder: { orderData: OrderItem }; 
    Products: undefined;
    Language: undefined;
    MyCart: undefined;
    Category: undefined;
    Notifications: undefined;
    Questions: undefined;
    ProductDetails: { product: any }; 
    Writereview: undefined;
    Profile: undefined;
    Wishlist: undefined;
    Search: undefined;
    Components: undefined;
    Coupons: undefined;
    SavedAddresses: undefined;
    
    
    Checkout: {
        cartItems: CartItemForCheckout[]; 
    };
    
    Addcard: undefined;
    Payment: undefined;
    SaveAddress: undefined;
    Myorder: undefined;
    AddCard: undefined;
    Notification: undefined;
    
    // ⭐ HOME AHORA RECIBE PARÁMETROS DE FILTRADO
    Home: { category?: string, searchTerm?: string } | undefined; 
    
    Accordion: undefined;
    ActionModals: undefined;
    BottomSheet: undefined;
    ModalBox: undefined;
    Buttons: undefined;
    Badges: undefined;
    Charts: undefined;
    Headers: undefined;
    lists: undefined;
    Pricings: undefined;
    DividerElements: undefined;
    Snackbars: undefined;
    Socials: undefined;
    Swipeable: undefined;
    Tabs: undefined;
    Tables: undefined;
    Toggles: undefined;
    Inputs: undefined;
    Footers: undefined;
    TabStyle1: undefined;
    TabStyle2: undefined;
    TabStyle3: undefined;
    TabStyle4: undefined;
    Datepicker: undefined;
    Search2: undefined;
    QrCodeScanner: undefined;
};