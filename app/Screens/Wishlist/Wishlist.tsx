import React, { useState, useMemo } from 'react'
import { View, Text, TouchableOpacity, SafeAreaView, Platform } from 'react-native'
import { useTheme } from '@react-navigation/native'
import { COLORS, FONTS, SIZES } from '../../constants/theme';
import { IconButton } from 'react-native-paper';
import { Feather } from "@expo/vector-icons";
import { GlobalStyleSheet } from '../../constants/StyleSheet';
import { ScrollView } from 'react-native-gesture-handler';
import CardStyle1 from '../../components/Card/CardStyle1';
import { StackScreenProps } from '@react-navigation/stack';
import { RootStackParamList } from '../../Navigations/RootStackParamList';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart } from '../../redux/reducer/cartReducer';
import { removeFromwishList } from '../../redux/reducer/wishListReducer';


const sliderData = [
    {
        title: "Todo", // Traducción de "All"
        active: true,
    },
    {
        title: "Galletas", // Traducción de "Cookies"
    },
    {
        title: "Pasteles", // Traducción de "Cakes"
    },
    {
        title: "Croissant",
    },
    {
        title: "Bagel",
    },
]

type WishlistScreenProps = StackScreenProps<RootStackParamList, 'Wishlist'>;

const Wishlist = ({ navigation } : WishlistScreenProps) => {

    const theme = useTheme();
    const { colors } : {colors : any } = theme;

    const wishList = useSelector((state:any) => state.wishList.wishList);

    const dispatch = useDispatch();

    const addItemToCart = (data: any) => {
        dispatch(addToCart(data));
    }

    const removeItemFromWishList = (data: any) => {
        dispatch(removeFromwishList(data));
    }

    const [activeFilter, setActiveFilter] = useState(sliderData[0]);

    // Lógica de Filtrado y CÁLCULO DE TOTAL (usando useMemo para optimización)
    const { filteredWishlist, totalAmount } = useMemo(() => {
        const activeTitle = activeFilter.title;
        
        let listToUse;

        // 1. Aplicar filtro
        if (activeTitle === "Todo") {
            listToUse = wishList;
        } else {
            // Asegúrate de que el objeto 'item' tenga la propiedad 'category' y 'price'
            listToUse = wishList.filter((item: any) => item.category === activeTitle);
        }

        // 2. Calcular el monto total
        const calculatedTotalAmount = listToUse.reduce((sum: number, item: any) => {
            // ⭐⭐⭐ CÓDIGO CORREGIDO: Limpiar la cadena de precio antes de convertir a número ⭐⭐⭐
            const priceString = String(item.price);
            
            // Eliminar caracteres no numéricos como '$', ',', y espacios
            const cleanedPriceString = priceString.replace(/[^0-9.]/g, ''); 
            
            // Convertir a número flotante. Si falla, usamos 0.
            const itemPrice = parseFloat(cleanedPriceString) || 0; 
            // ⭐⭐⭐ FIN CÓDIGO CORREGIDO ⭐⭐⭐

            return sum + itemPrice;
        }, 0); 

        // Devolvemos tanto la lista filtrada como el total calculado
        return { 
            filteredWishlist: listToUse, 
            totalAmount: calculatedTotalAmount.toFixed(2) // Formateamos a 2 decimales para la moneda
        };
        
    }, [wishList, activeFilter]); 

    const totalItems = filteredWishlist.length;

    // Función para manejar el clic en el botón de filtro
    const handleFilterPress = (data: typeof sliderData[0]) => {
        setActiveFilter(data);
    }


    return (
        <SafeAreaView style={{ backgroundColor: colors.background, flex: 1 }}>
            {/* --- Encabezado --- */}
            <View
                style={[{
                    shadowColor: 'rgba(50, 21, 17, 0.10)',
                    shadowOffset: {
                        width: 0,
                        height: 0,
                    },
                    shadowOpacity: .1,
                    shadowRadius: 5,
                }, Platform.OS === "ios" && {
                    backgroundColor: colors.card,
                }]}
            >
                <View
                    style={[{
                        height: 60,
                        flexDirection: 'row',
                        alignItems: 'center',
                        backgroundColor: colors.card,
                        borderBottomLeftRadius:20,
                        borderBottomRightRadius:20,
                    }]}
                >
                    <View style={[GlobalStyleSheet.container, {
                        flexDirection: 'row',
                        alignItems: 'center',
                        paddingLeft: 20,
                        justifyContent: 'space-between'
                    }]}
                    >
                        <View style={{}}>
                            <Text style={{ ...FONTS.DKDisplayPatrol, fontSize: 18, color: colors.title, textAlign: 'left' }}>Mi Lista de Deseos</Text>
                            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
                                <Text style={{ ...FONTS.fontBold, fontSize: 14, color:COLORS.primary }}>{totalItems}<Text style={{ ...FONTS.fontRegular, fontSize: 14, color: colors.title }}> Artículos</Text></Text>
                                <View style={{ height: 4, width: 4, backgroundColor: colors.title, transform: [{ rotate: '45deg' }] }}></View>
                                <Text style={{ ...FONTS.fontRegular, fontSize: 14, color: colors.title }}>Total:<Text style={{ ...FONTS.fontBold,color:COLORS.primary }}> ${totalAmount}</Text></Text> {/* Usando el total calculado */}
                            </View>
                        </View>
                        <View style={{}}>
                            <IconButton
                                onPress={() => navigation.navigate('Search')}
                                size={20}
                                iconColor={colors.textLight}
                                icon={props => <Feather name="search" {...props} />}
                            />
                        </View>
                    </View>
                </View>
            </View>

            {/* --- Filtros de Categoría (Solo si hay items) --- */}
            <View style={[GlobalStyleSheet.container,{flex:1}]}>
                {wishList.length > 0 ? 
                    <View style={{ marginHorizontal: -15,marginBottom:15 }}>
                        <ScrollView
                            horizontal
                            showsHorizontalScrollIndicator={false}
                            contentContainerStyle={{ paddingHorizontal: 15 }}
                        >
                            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, marginRight: 10 }}>
                                {sliderData.map((data:any, index:any) => {
                                    return (
                                        <TouchableOpacity
                                            key={index}
                                            activeOpacity={0.5}
                                            onPress={() => handleFilterPress(data)} // Usando la función de filtro
                                            style={[{
                                                backgroundColor:colors.card,
                                                borderRadius:30,
                                                height: 40,
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                marginTop:5,
                                                paddingHorizontal: 25,
                                                paddingVertical: 5
                                            },activeFilter === data && { // Usando activeFilter
                                                backgroundColor:COLORS.primary,
                                            }]}>
                                            <Text style={[{ ...FONTS.DKDisplayPatrol, fontSize: 16, color:colors.title },activeFilter === data &&{color:COLORS.white}]}>{data.title}</Text>
                                        </TouchableOpacity>
                                    )
                                })}
                            </View>
                        </ScrollView>
                    </View>
                    :
                    null
                } 
                
                {/* --- Lista de Items Filtrada --- */}
                <ScrollView
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={{
                        paddingBottom: 100,
                        flexGrow:1,
                        justifyContent:wishList.length === 0 ? 'center' : 'flex-start',
                        alignItems:wishList.length === 0 ? 'center' : 'flex-start',
                        marginTop:10 
                    }}
                >
                    <View style={[GlobalStyleSheet.row]}>
                        {/* Iteramos sobre la lista FILTRADA: filteredWishlist */}
                        {filteredWishlist.map((data:any, index:any) => {
                            return (
                                <View key={index} style={[GlobalStyleSheet.col50, { marginBottom: 20 }]}>
                                    <CardStyle1
                                        id={data.id}
                                        image={data.image}
                                        title={data.title}
                                        price={data.price}
                                        discount={data.discount}
                                        review={data.review}
                                        closebtn
                                        likebtn
                                        onPress1={() => removeItemFromWishList(data.id)}
                                        onPress2={() =>{addItemToCart(data) ; navigation.navigate('MyCart')}}
                                        // ⭐⭐⭐ CÓDIGO CORREGIDO: Usar la clave 'product' para coincidir con Home.tsx ⭐⭐⭐
                                        onPress={() => navigation.navigate('ProductDetails', { product: data })}
                                    />
                                </View>
                            )
                        })}

                        {/* --- Mensaje de Lista Vacía --- */}
                        {wishList.length === 0 && 
                            <View
                                style={{
                                    alignItems:'center',
                                    justifyContent:'center',
                                    marginTop:110
                                }}
                            >
                                <View
                                    style={{
                                        height:60,
                                        width:60,
                                        borderRadius:60,
                                        alignItems:'center',
                                        justifyContent:'center',
                                        backgroundColor:theme.dark ? 'rgba(255,255,255,0.15)':COLORS.primaryLight,
                                        marginBottom:20,
                                    }}
                                >
                                    <Feather color={colors.title} size={24} name='heart'/>
                                </View>
                                <Text style={{...FONTS.h5,color:colors.title,marginBottom:8}}>¡Tu Lista de Deseos está Vacía!</Text>
                                <Text
                                    style={{
                                        ...FONTS.fontSm,
                                        color:colors.text,
                                        textAlign:'center',
                                        paddingHorizontal:40,
                                        marginBottom:30,
                                    }}
                                >Añade productos a tus favoritos y compra ahora.</Text>
                            </View>
                        }

                         {/* --- Mensaje de Filtro sin Resultados --- */}
                         {wishList.length > 0 && filteredWishlist.length === 0 &&
                            <View
                                style={{
                                    alignItems:'center',
                                    justifyContent:'center',
                                    marginTop:110
                                }}
                            >
                                <Text style={{...FONTS.h5,color:colors.title,marginBottom:8}}>¡No hay resultados!</Text> 
                                <Text
                                    style={{
                                        ...FONTS.fontSm,
                                        color:colors.text,
                                        textAlign:'center',
                                        paddingHorizontal:40,
                                        marginBottom:30,
                                    }}
                                >No tienes artículos de "{activeFilter.title}" en tu lista de deseos.</Text>
                            </View>
                        }
                    </View>
                </ScrollView>
            </View>
        </SafeAreaView>
    )
}

export default Wishlist;