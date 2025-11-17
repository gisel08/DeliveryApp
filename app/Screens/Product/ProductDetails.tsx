import React, { useState } from 'react'
import { View, Text, SafeAreaView, Image, TouchableOpacity, Platform } from 'react-native'
import { useTheme, RouteProp } from '@react-navigation/native'
import { GlobalStyleSheet } from '../../constants/StyleSheet';
import Header from '../../layout/Header';
import {FONTS, COLORS, SIZES } from '../../constants/theme';
import CheckoutItems from '../../components/CheckoutItems';
import { ScrollView } from 'react-native-gesture-handler';
import { IMAGES } from '../../constants/Images';
import { StackScreenProps } from '@react-navigation/stack';
import { RootStackParamList } from '../../Navigations/RootStackParamList';
import { useDispatch } from 'react-redux';
import { addToCart } from '../../redux/reducer/cartReducer'; 
import Button from '../../components/Button/Button';

// --- INTERFAZ DEL PRODUCTO ESPERADO ---
interface ProductItem {
    id: string;
    image: any;
    title: string;
    price: string; // Ejemplo: "$140.20"
    review?: string; // Opcional
    description?: string;
    oldPrice?: string; // Precio anterior si hay descuento
}

// --- TIPOS DE RUTA para recibir el producto ---
type ProductDetailsRouteProp = RouteProp<RootStackParamList, 'ProductDetails'>;

interface ProductDetailsScreenProps {
    navigation: StackScreenProps<RootStackParamList, 'ProductDetails'>['navigation'];
    route: ProductDetailsRouteProp;
}
// --------------------------------------------------


const ProductDetails = ({ navigation, route } : ProductDetailsScreenProps) => {

    const theme = useTheme();
    const { colors } : {colors : any } = theme;

    // ⭐ 1. Extraer el producto de los parámetros de la ruta
    const FALLBACK_PRODUCT: ProductItem = {
        id: "FALLBACK_001", 
        image: IMAGES.itemDetails7,
        title: "Special Choco Chips Cake (Fallback)",
        price: "$270.00",
        oldPrice: "$310.00",
        description: "There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humor.",
    };
    
    // Si no hay producto, usamos el fallback. Esto asegura que el producto mostrado sea el que se pasó por la ruta.
    const productData: ProductItem = (route.params as any)?.product || FALLBACK_PRODUCT;

    // --- ESTADOS Y DATOS LOCALES ---
    const productColors = ["#B45E58", "#5F75C5", "#C58F5E", "#919191", "#A872B1", "#699156"];
    const productWeight = ["250 G", "500 G", "750 G", "1 KG", "1.5 KG"];

    const [activeColor, setActiveColor] = useState(productColors[0]);
    const [activeWeight, setActiveWeight] = useState(productWeight[0]);
    const [selectedQuantity, setSelectedQuantity] = useState(1); 

    const dispatch = useDispatch();

    const addItemToCart = () => {
        // ⭐ 2. USAMOS LOS DATOS DINÁMICOS DEL PRODUCTO
        dispatch(addToCart({
            id: productData.id,
            image: productData.image,
            title: productData.title,
            price: productData.price,
            review: productData.review || "5.0", // Usar el review si existe, sino un default
            quantity: selectedQuantity,
        } as any ));
    }
    
    const handleQuantityChange = (newQuantity: number) => {
        setSelectedQuantity(newQuantity);
    }
    
    // Función simple para obtener el precio sin formato para la línea tachada
    const getPriceWithoutFormat = (priceString: string): string => {
        return priceString.replace(/[^0-9.]/g, '');
    };

    return (
        <SafeAreaView style={[GlobalStyleSheet.container,{padding:0, backgroundColor: colors.background, flex: 1 }]}>
            <View style={{position:'absolute',left:0,top:0,width:'100%',zIndex:1}}>
                <Header
                    title="Product Details"
                    leftIcon={'back'}
                    rightIcon={'cart'}
                    // ⭐ CAMBIO CLAVE: Agregamos onPressLeft para el botón de regresar
                    onPressLeft={() => navigation.goBack()}
                    // onPressRight para el ícono del carrito (asumiendo que así funciona tu Header)
                    onPressRight={() => navigation.navigate('MyCart')}
                />
            </View>
            <ScrollView
                showsVerticalScrollIndicator={false}
            >
                <View
                    style={{
                        height:null,
                        width:'100%',
                        aspectRatio:1/1.1,
                        backgroundColor:colors.card,
                        borderBottomLeftRadius:30,
                        borderBottomRightRadius:30,
                        overflow:'hidden'
                    }}
                >
                    {/* ⭐ IMAGEN DINÁMICA */}
                    <Image
                        style={{ width: '100%', height:null, aspectRatio: 1 /1.2,resizeMode:'contain'}}
                        source={productData.image}
                    />
                </View>
                <View style={[GlobalStyleSheet.container, { marginTop:0 }]}>
                    <View style={{ marginTop: 10, marginBottom: 20 }}>
                        {/* ⭐ TÍTULO DINÁMICO */}
                        <Text 
                            style={{ 
                                ...FONTS.DKDisplayPatrol, 
                                fontSize: 35, 
                                color: colors.title
                                }}
                            >{productData.title}</Text>
                    </View>
                    <View style={{ flexDirection: 'row', gap: 60, }}>
                        <View>
                            <Text style={{ ...FONTS.DKDisplayPatrol, fontSize: 16, color: colors.title }}>Price:</Text>
                            <View style={{ flexDirection: 'row', alignItems:'baseline', gap: 5,}}>
                                {/* ⭐ PRECIO ACTUAL DINÁMICO */}
                                <Text style={{ ...FONTS.AntonSCRegular, fontSize: 30, color: COLORS.primary }}>
                                    {productData.price}
                                </Text>
                                {/* ⭐ PRECIO ANTERIOR DINÁMICO (Si está definido) */}
                                {productData.oldPrice && (
                                    <Text style={{ ...FONTS.AntonSCRegular, fontSize: 18, color: colors.text, textDecorationLine: 'line-through' }}>
                                        {productData.oldPrice}
                                    </Text>
                                )}
                                {!productData.oldPrice && (
                                     <Text style={{ ...FONTS.AntonSCRegular, fontSize: 18, color: colors.text, textDecorationLine: 'line-through' }}>
                                        {/* ⭐ CORRECCIÓN: Usar parseFloat para convertir el string a número antes de multiplicar */}
                                        ${(parseFloat(getPriceWithoutFormat(productData.price)) * 1.15).toFixed(2)}
                                    </Text>
                                )}
                            </View>
                        </View>
                        <View>
                            <Text style={{ ...FONTS.DKDisplayPatrol, fontSize: 16, color: colors.title  }}>Quantity:</Text>
                            <View style={{ marginTop: 15 }}>
                                <CheckoutItems 
                                    initialQuantity={selectedQuantity}
                                    onQuantityChange={handleQuantityChange}
                                />
                            </View>
                        </View>
                    </View>
                    <View style={{ marginTop: 15 }}>
                        <Text style={{ ...FONTS.DKDisplayPatrol, fontSize: 16, color: colors.title }}>Weight:</Text>
                        <View
                            style={{
                                flexDirection: 'row',
                                marginTop: 10
                            }}>
                            {productWeight.map((data:any, index:any) => {
                                return (
                                    <TouchableOpacity
                                        activeOpacity={0.8}
                                        onPress={() => setActiveWeight(data)}
                                        key={index}
                                        style={[{
                                            height: 34,
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            marginHorizontal: 4,
                                            backgroundColor: colors.card,
                                            paddingHorizontal:17,
                                            borderRadius:10
                                        }, activeWeight === data && {
                                            backgroundColor: COLORS.primary,
                                            borderColor: COLORS.primary,
                                            borderBottomWidth:1
                                        }]}
                                    >
                                        <Text style={[{ ...FONTS.fontSemiBold, fontSize: 14, color: colors.title }, activeWeight === data && { color: COLORS.white }]}>{data}</Text>
                                    </TouchableOpacity>
                                )
                            })}
                        </View>
                    </View>
                    <View style={{ marginTop: 10 }}>
                        <Text style={{ ...FONTS.DKDisplayPatrol, fontSize: 16, color: colors.title}}>Description:</Text>
                        <View>
                            {/* ⭐ DESCRIPCIÓN DINÁMICA */}
                            <Text style={{ ...FONTS.fontRegular, fontSize: 18, color: colors.title, opacity: 0.7, marginTop: 10,lineHeight:24 }}>
                                {productData.description || "No description available for this product."}
                            </Text>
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
                }, Platform.OS === "ios" && {
                    backgroundColor: colors.card,
                    borderRadius:35
                }]}
            >
                <View 
                    style={{ 
                        height: 88, 
                        width: '100%', 
                        backgroundColor:theme.dark ? colors.background : colors.card,
                        borderTopLeftRadius:20,
                        borderTopRightRadius:20 
                    }}
                >
                    <View style={[GlobalStyleSheet.container, { paddingHorizontal: 10, marginTop: 20, padding: 0 }]}>
                        <Button
                            title={'Add To cart'}
                            onPress={() => {addItemToCart(); navigation.navigate('MyCart')}}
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

export default ProductDetails;