// Archivo: Checkout.tsx

import React from 'react'
import { View, Text, SafeAreaView, TouchableOpacity, Image, TextInput, Platform } from 'react-native'
import { useTheme, RouteProp } from '@react-navigation/native'
import Header from '../../layout/Header';
import { GlobalStyleSheet } from '../../constants/StyleSheet';
import { COLORS, FONTS, SIZES } from '../../constants/theme';
import { ScrollView } from 'react-native-gesture-handler';
import { useDispatch } from 'react-redux'; 

// ⭐⭐ IMPORTACIONES CLAVE DE ACCIONES REALES
import { addOrder } from '../../redux/reducer/orderReducer'; 
import { clearCart } from '../../redux/reducer/cartReducer'; 

import Button from '../../components/Button/Button';
import { IMAGES } from '../../constants/Images';
import { StackScreenProps } from '@react-navigation/stack';
import { RootStackParamList } from '../../Navigations/RootStackParamList';

// --- INTERFACES ---
interface CartItem {
    id: string;
    image: any;
    title: string;
    price: string;
    review?: string;
    quantity: number;
}
interface OrderToSave {
    id: string;
    image: any;
    title: string;
    price: string; 
    review: string;
    btntitel: string;
    items: CartItem[];
}
type CheckoutRouteProp = RouteProp<RootStackParamList, 'Checkout'>;

interface CheckoutProps {
    navigation: StackScreenProps<RootStackParamList, 'Checkout'>['navigation'];
    route: CheckoutRouteProp;
}
// ----------------------------------------------------------------------


const checkoutData = [
    {
        image: IMAGES.map,
        title: "Dirección de Entrega",
        text: "123 Calle Principal, Ciudad Ejemplo, USA 12345",
        navigate: "SavedAddresses"
    },
    {
        image: IMAGES.card2,
        title: "Método de Pago",
        text: "XXXX XXXX XXXX 3456",
        navigate: "Payment"
    },
]

const Checkout = ({ navigation, route } : CheckoutProps) => {

    const theme = useTheme();
    const { colors } : {colors : any } = theme;
    const dispatch = useDispatch();

    const cartItems: CartItem[] = (route.params as { cartItems?: CartItem[] })?.cartItems || [];

    // --- FUNCIÓN DE CÁLCULO DE TOTALES ---
    const calculateTotals = () => {
        let subtotal = 0;
        const getNumericPrice = (priceString: string): number => {
            const cleanPrice = String(priceString).replace(/[^0-9.]/g, '');
            return parseFloat(cleanPrice) || 0;
        };
        
        cartItems.forEach(item => {
            const price = getNumericPrice(item.price);
            subtotal += price * (item.quantity || 1);
        });

        const discountAmount = 0.00; 
        const shippingCost = 0.00; 
        const grandTotal = subtotal - discountAmount + shippingCost;

        return {
            subtotal: subtotal,
            discount: discountAmount,
            shipping: shippingCost,
            grandTotal: Math.max(0, grandTotal),
        };
    };

    const totals = calculateTotals();

    const formatCurrency = (value: number) => `$${value.toFixed(2)}`;
    
    // ⭐ FUNCIÓN CLAVE: Guardar la orden y navegar
    const handleSubmitOrder = () => {
        if (cartItems.length === 0) {
            console.warn("El carrito está vacío, no se puede enviar la orden.");
            navigation.goBack(); 
            return;
        }

        const newOrder: OrderToSave = {
            id: new Date().getTime().toString(), 
            image: cartItems[0]?.image || IMAGES.item11, 
            title: cartItems.length > 1 ? `Orden de ${cartItems.length} productos` : cartItems[0]?.title || "Nueva Orden",
            price: formatCurrency(totals.grandTotal), 
            review: "5.0", 
            btntitel: "Rastrear Orden",
            items: cartItems, // Detalles de los productos
        };

        // 1. Despachar la acción REAL
        dispatch(addOrder(newOrder));
        
        // 2. Limpiar el carrito
        dispatch(clearCart()); 
        
        // 3. Navegar a la pantalla de Mis Órdenes
        navigation.navigate('Myorder');
    };
    
    
    return (
        <SafeAreaView style={{ backgroundColor: colors.background, flex: 1 }}>
            <Header
                title={"Finalizar Compra"}
                leftIcon={'back'}
                onPressLeft={() => navigation.goBack()} 
            />
            <ScrollView contentContainerStyle={{ paddingBottom: 120 }}>
                <View style={[GlobalStyleSheet.container, { paddingTop: 10 }]}>
                    {checkoutData.map((data:any, index) => {
                        return (
                            <TouchableOpacity
                                onPress={() => navigation.navigate(data.navigate as keyof RootStackParamList)}
                                style={{
                                    flexDirection: 'row',
                                    alignItems: 'center',
                                    justifyContent: 'space-between',
                                    borderBottomWidth: 1,
                                    borderBottomColor: colors.border,
                                    paddingBottom: 10,
                                    marginTop: 10
                                }}
                                key={index}
                            >
                                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10,flex:1 }}>
                                    <View 
                                        style={{ 
                                            height: 40, 
                                            width: 40, 
                                            backgroundColor:COLORS.primary, 
                                            alignItems: 'center', 
                                            justifyContent: 'center',
                                            borderRadius:10 
                                        }}
                                    >
                                        <Image
                                            style={{ height: 20, width: 20, tintColor:COLORS.card, resizeMode: 'contain' }}
                                            source={data.image}
                                        />
                                    </View>
                                    <View style={{flex:1}}>
                                        <Text style={{ ...FONTS.DKDisplayPatrol, fontSize: 16,textTransform:'uppercase', color: colors.title }}>{data.title}</Text>
                                        <Text style={{ ...FONTS.fontMedium, fontSize: 15, color: colors.title ,opacity:0.60}}>{data.text}</Text>
                                    </View>
                                </View>
                                <View>
                                    <Image
                                        style={{ height: 16, width: 16, resizeMode: 'contain', tintColor: colors.title }}
                                        source={IMAGES.rightarrow}
                                    />
                                </View>
                            </TouchableOpacity>
                        )
                    })}
                    <View style={{ marginTop: 20, }}>
                        <Text style={{ ...FONTS.fontSemiBold, fontSize: 15, color: colors.text,textTransform:'uppercase' }}>Notas Adicionales:</Text>
                        <View 
                            style={{ 
                                height: 120, 
                                width: '100%', 
                                backgroundColor: colors.card, 
                                marginTop: 10 ,
                                borderRadius:SIZES.radius_sm
                            }}
                        >
                            <TextInput
                                style={{
                                    ...FONTS.fontRegular,
                                    fontSize: 15,
                                    color: colors.title,
                                    paddingVertical: 12,
                                    paddingHorizontal: 15,
                                }}
                                placeholder='Escribe aquí'
                                multiline
                                placeholderTextColor={colors.textLight}
                            />
                        </View>
                    </View>
                    
                    <View style={{ marginTop: 20, paddingBottom: 20 }}>
                        <Text style={{ ...FONTS.DKDisplayPatrol, fontSize: 18, color: colors.title, textTransform: 'uppercase', marginBottom: 15 }}>Resumen de la Orden</Text>
                        
                        {cartItems.map((item, index) => {
                            const numericPrice = parseFloat(String(item.price).replace(/[^0-9.]/g, '')) || 0;

                            return (
                                <View 
                                    key={index}
                                    style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 15 }}
                                >
                                    <Text style={{ ...FONTS.fontRegular, fontSize: 16, color: colors.title, opacity: 0.60, flexShrink: 1 }}>
                                        {item.title}
                                    </Text>
                                    <Text style={{ ...FONTS.fontSemiBold, fontSize: 14, color: colors.title, marginLeft: 10 }}>
                                        {item.quantity || 1} x {formatCurrency(numericPrice)}
                                    </Text>
                                </View>
                            );
                        })}
                        
                        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom:15 }}>
                            <Text style={{ ...FONTS.fontRegular, fontSize: 16, color:colors.title,opacity:0.60 }}>Subtotal</Text>
                            <Text style={{ ...FONTS.fontSemiBold, fontSize: 14, color: colors.title }}>{formatCurrency(totals.subtotal)}</Text>
                        </View>
                        
                        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom:15 }}>
                            <Text style={{ ...FONTS.fontRegular, fontSize: 16, color:colors.title,opacity:0.60 }}>Descuento</Text>
                            <Text style={{ ...FONTS.fontSemiBold, fontSize: 14, color: colors.title }}>-{formatCurrency(totals.discount)}</Text>
                        </View>
                        
                        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom:15 }}>
                            <Text style={{ ...FONTS.fontRegular, fontSize: 16, color:colors.title,opacity:0.60}}>Envío</Text>
                            <Text style={{ ...FONTS.fontSemiBold, fontSize: 14, color: COLORS.success }}>GRATIS</Text>
                        </View>
                        
                        <View style={{ borderWidth: 1, borderColor:colors.border }}></View>
                        
                        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 20,marginBottom:10 }}>
                            <Text style={{ ...FONTS.DKDisplayPatrol, fontSize: 18, color: colors.title,textTransform:'uppercase' }}>Total a Pagar</Text>
                            <Text style={{ ...FONTS.AntonSCRegular, fontSize:20, color:COLORS.primary }}>{formatCurrency(totals.grandTotal)}</Text>
                        </View>
                    </View>
                </View>
            </ScrollView>
            <View
                style={[{
                   shadowColor: 'rgba(0, 0, 0, 0.10)',
                    shadowOffset: {
                        width: -2,
                        height: 3,
                    },
                    shadowOpacity: .2,
                    shadowRadius: 5,
                    position: 'absolute', 
                    bottom: 0,
                    width:'100%'
                }, Platform.OS === "ios" && {
                    backgroundColor: colors.card,
                    borderRadius:35
                }]}
            >
                <View style={{ height: 88, backgroundColor:theme.dark ? colors.background : colors.card,borderTopWidth:1,borderTopColor:colors.background,borderTopLeftRadius:20,borderTopRightRadius:20 }}>
                    <View style={[GlobalStyleSheet.container, { paddingHorizontal: 10, marginTop: 15, paddingTop: 0 }]}>
                        <Button
                            title={"Confirmar Orden"}
                            // ⭐ LLAMA A LA FUNCIÓN QUE GUARDA Y NAVEGA
                            onPress={handleSubmitOrder}
                            color={theme.dark ? COLORS.white :COLORS.primary}
                            text={colors.card}
                            btnRounded
                        />
                    </View>
                </View>
            </View>
        </SafeAreaView>
    )
}

export default Checkout;