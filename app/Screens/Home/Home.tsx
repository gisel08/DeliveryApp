import React, { useRef, useState, useEffect, useMemo } from 'react'
import { useTheme, useRoute } from '@react-navigation/native' 
import { View, Text, SafeAreaView, Image, TouchableOpacity, StyleSheet, TextInput, Platform } from 'react-native'
import { GlobalStyleSheet } from '../../constants/StyleSheet';
import { COLORS, FONTS, SIZES } from '../../constants/theme';
import { ScrollView } from 'react-native-gesture-handler';
import CardStyle1 from '../../components/Card/CardStyle1';
import { IMAGES } from '../../constants/Images';
// ⭐ CORRECCIÓN: StackScreenProps debe importarse desde @react-navigation/stack
import { StackScreenProps } from '@react-navigation/stack'; 
import { RootStackParamList } from '../../Navigations/RootStackParamList';
import { useDispatch } from 'react-redux';
import { addTowishList } from '../../redux/reducer/wishListReducer';
import { addToCart } from '../../redux/reducer/cartReducer';
import BottomSheet2 from '../Shortcode/BottomSheet2';
import StrokeTitle from '../../components/StrokeTitle';


// --- DATOS Y TIPOS CON FILTRADO ---

const ArrivalData = [
    { title: "Todo", key: "ALL" }, 
    { title: "Galletas", key: "GALLETAS" },
    { title: "Croissant", key: "CROISSANT" },
    { title: "Bagel", key: "BAGEL" },
    { title: "Cupcake", key: "CUPCAKE" }, 
    { title: "Donas", key: "DONAS" },

]

interface ProductItem {
    id: string;
    image: any;
    title: string;
    price: string;
    review: string;
    category: string; 
    discount?: string; 
    description?: string;
}

const CardStyle1Data: ProductItem[] = [
    {
        id:"0",
        image: IMAGES.item11,
        title: "Galletas de Chispas de Chocolate",
        price: "$45.99",
        review:"4.8",
        discount: "$60.00",
        description: "Deliciosas galletas de mantequilla con chispas de chocolate. Ideales para un café.",
        category: "GALLETAS", 
    },
    {
        id:"1",
        image: IMAGES.item12,
        title: "Cupcake Red Velvet Especial",
        price: "$142.20",
        review:"4.8",
        discount: "$180.00",
        description: "Cupcake de terciopelo rojo coronado con crema de queso y chispas de colores.",
        category: "CUPCAKE", 
    },
    {
        id:"2",
        image: IMAGES.item13,
        title: "Croissant Francés de Mantequilla",
        price: "$35.00",
        review:"4.8",
        discount: "$45.00",
        description: "Clásico croissant francés, hojaldrado y suave. Perfecto para el desayuno.",
        category: "CROISSANT", 
    },
    {
        id:"3",
        image: IMAGES.item14,
        title: "Tarta de Crema Vainilla",
        price: "$95.50",
        review:"4.8",
        discount: "$110.00",
        description: "Una pequeña tarta rellena de suave crema pastelera de vainilla.",
        category: "PASTELES", 
    },
    {
        id:"02",
        image: IMAGES.item15,
        title: "Mini Dona Glaseada",
        price: "$25.00",
        review:"4.8",
        discount: "$30.00",
        description: "Dona pequeña, suave y esponjosa, cubierta con un glaseado de azúcar simple.",
        category: "DONAS", 
    },
    {
        id:"03",
        image: IMAGES.item16,
        title: "Panecillo de Queso y Romero",
        price: "$40.00",
        review:"4.8",
        discount: "$50.00",
        description: "Panecillo salado con queso parmesano y un toque aromático de romero fresco.",
        category: "BAGEL", 
    },
]

const selectionData = [
    { image: IMAGES.item12, title: "Cupcake", categoryKey: "CUPCAKE" },
    { image: IMAGES.item21, title: "Galletas", categoryKey: "GALLETAS" },
    { image: IMAGES.product7, title: "Croissant", categoryKey: "CROISSANT" },
    { image: IMAGES. product5, title: "Panecillos", categoryKey: "BAGEL" },
    { image: IMAGES. item15, title: "Donas", categoryKey: "DONAS" }



]

// Tipado de la ruta
type HomeRouteParams = {
    category?: string;
    searchTerm?: string;
};
type HomeScreenProps = StackScreenProps<RootStackParamList, 'Home'>;


const Home = ({navigation} : HomeScreenProps) => {

    const theme = useTheme();
    const { colors } : {colors : any } = theme;
    // useRoute para leer parámetros de navegación anidada (params.params.params)
    const route = useRoute();
    
    const dispatch = useDispatch();
    const sheetRef = useRef<any>();

    // Extracción de parámetros de navegación anidada o directa
    const { category, searchTerm } = (route.params?.params?.params as HomeRouteParams) 
                                      || (route.params as HomeRouteParams) 
                                      || {};
    
    // Inicialización del estado de tabs/filtros
    const initialTab = category 
        ? ArrivalData.find(item => item.key === category.toUpperCase()) || ArrivalData[0] 
        : ArrivalData[0];
        
    const [activeTab, setActiveTab] = useState(initialTab);
    const [currentSearchTerm, setCurrentSearchTerm] = useState(searchTerm || "");


    // Sincronizar estado con parámetros de navegación
    useEffect(() => {
        if (category) {
            const tab = ArrivalData.find(item => item.key === category.toUpperCase());
            if (tab) setActiveTab(tab);
        }
        if (searchTerm) {
             setCurrentSearchTerm(searchTerm);
             setActiveTab(ArrivalData[0]); 
        } else if (category && category !== "ALL") {
             setCurrentSearchTerm("");
        }
    }, [category, searchTerm]);


    // Lógica de filtrado
    const filteredProducts = useMemo(() => {
        return CardStyle1Data.filter(product => {
            const activeKey = activeTab.key;
            
            if (currentSearchTerm) {
                return product.title.toLowerCase().includes(currentSearchTerm.toLowerCase());
            }

            const tabMatch = activeKey === "ALL" || product.category.toUpperCase() === activeKey;
            return tabMatch;
        });
    }, [activeTab, currentSearchTerm]);


    // --- MANEJADORES ---

    const addItemToWishList = (data: any) => {
        dispatch(addTowishList(data));
    }

    const addItemToCart = (data: any) => {
        dispatch(addToCart(data));
    }
    
    const navigateToProductDetails = (product: ProductItem) => {
        navigation.navigate('ProductDetails', {
            product: {
                id: product.id,
                image: product.image,
                title: product.title,
                price: product.price, 
                oldPrice: product.discount,
                review: product.review,
                description: product.description,
            }
        });
    }

    const handleTabPress = (data: typeof ArrivalData[0]) => {
        setActiveTab(data);
        setCurrentSearchTerm(""); 
    };

    return (
        <SafeAreaView style={[GlobalStyleSheet.container,{padding:0, backgroundColor: colors.background, flex: 1,marginBottom:0 }]}>
            <ScrollView
                showsVerticalScrollIndicator={false}
            >
                {/* --- Encabezado y Localización (Caja Blanca/Sombra) --- */}
                <View
                    style={[{
                        shadowColor: 'rgba(0, 0, 0, 0.60)',
                        shadowOffset: { width: 0, height: 0, },
                        shadowOpacity: .1,
                        shadowRadius: 5,
                    }, Platform.OS === "ios" && {
                        backgroundColor: colors.card,
                    }]}
                >
                    <View 
                        style={[GlobalStyleSheet.container,{ 
                            flexDirection: 'row', 
                            alignItems: 'center', 
                            justifyContent: 'space-between', 
                            height:60,
                            backgroundColor:colors.card,
                            borderBottomRightRadius:20,
                            borderBottomLeftRadius:20
                        }]}
                    >
                        <View
                            style={{ padding: 5 }}
                        >
                            <View style={{flexDirection:'row',alignItems:'center',gap:5}}>
                                <Image
                                    style={[GlobalStyleSheet.image3,]}
                                    source={IMAGES.map}
                                />
                                <View>
                                    <Text style={{...FONTS.DKDisplayPatrol,fontSize:18,color:colors.title}}>Los Ángeles</Text>
                                    <Text style={{...FONTS.fontRegular,fontSize:13,color:colors.text}}>456 Avenida Elm Apto 5B</Text>
                                </View>
                            </View>
                        </View>
                        <TouchableOpacity
                            onPress={() => navigation.openDrawer()}
                        >
                            <Image
                                style={{width:22,height:23,resizeMode:'contain'}}
                                source={IMAGES.menu}
                            />
                        </TouchableOpacity>
                    </View>
                </View>

                {/* --- Título Principal --- */}
                <View style={[GlobalStyleSheet.container,{alignItems:'center'}]}>
                    <Text style={{...FONTS.DKDisplayPatrol,fontSize:48,color:colors.title}}>Felicidad en</Text>
                    <View style={{flexDirection:'row',alignItems:'center'}}>
                        <Text style={[{...FONTS.DKDisplayPatrol,fontSize:48,color:colors.title},Platform.OS === 'web' && {fontSize:45}]}>cada</Text>
                        <StrokeTitle/>
                    </View>
                </View>

                {/* --- Banner del Chef (IMAGES.banner1) --- */}
                <View style={[GlobalStyleSheet.container,{padding:0}]}>
                    <View style={{paddingHorizontal:10}}>
                        <Image
                            style={{width:'100%',height:null,aspectRatio:1/.7,resizeMode:'contain'}}
                            source={IMAGES.banner1}
                        />
                        <View 
                            style={{
                                height:34,
                                width:84,
                                borderRadius:15,
                                backgroundColor:'#3F8FB1',
                                alignItems:'center',
                                justifyContent:'center',
                                position:'absolute',
                                top:100,
                                left:35,
                                transform:[{rotate:'-16deg'}]
                            }}
                        >
                            <Text style={{...FONTS.DKDisplayPatrol,fontSize:16,color:COLORS.card}}>Galletas</Text>
                        </View>
                        <View 
                            style={{
                                height:34,
                                width:71,
                                borderRadius:15,
                                backgroundColor:COLORS.white,
                                alignItems:'center',
                                justifyContent:'center',
                                position:'absolute',
                                top:125,
                                right:35,
                                transform:[{rotate:'16deg'}]
                            }}
                        >
                            <Text style={{...FONTS.DKDisplayPatrol,fontSize:16,color:COLORS.title}}>Pasteles</Text>
                        </View>
                    </View>
                </View>

                {/* --- Selección de Categorías (Imágenes) --- */}
                <View style={[GlobalStyleSheet.container,{padding:0}]}>
                    <View style={{ marginHorizontal: -15,paddingHorizontal:15 }}>
                        <ScrollView
                            horizontal
                            showsHorizontalScrollIndicator={false}
                            contentContainerStyle={{ paddingHorizontal: 15,paddingTop:10 }}
                        >
                            <View style={{ marginTop: 16, flexDirection: 'row', alignItems: 'center', gap: 20, justifyContent: 'center' }}>
                                {selectionData.map((data:any, index:any) => {
                                    return (
                                        <TouchableOpacity
                                            activeOpacity={0.8}
                                            key={index}
                                            style={{ alignItems: 'center' }}
                                            // ⭐ NAVEGACIÓN A DRAWERNAVIGATION
                                            onPress={() => navigation.navigate('DrawerNavigation', { 
                                                screen: 'BottomNavigation',
                                                params: { 
                                                    screen: 'Home', 
                                                    params: { category: data.categoryKey }
                                                }
                                            })}
                                        >
                                            <Image
                                                style={{ height:120, width:120, resizeMode: 'contain', borderRadius:25,marginBottom:15 }}
                                                source={data.image}
                                            />
                                            <Text style={{ ...FONTS.fontSemiBold, fontSize: 14, color:colors.title,lineHeight:17,textTransform:'uppercase' }}>{data.title}</Text>
                                        </TouchableOpacity>
                                    )
                                })}
                            </View>
                        </ScrollView>
                    </View>
                </View>

                {/* --- Nuevas Llegadas (Filtros de texto) --- */}
                <View style={[GlobalStyleSheet.container,{paddingTop:20}]}>
                    <Text style={{ ...FONTS.DKDisplayPatrol, fontSize:24, color: colors.title}}>Nuevas Llegadas</Text>
                    <View style={{ marginHorizontal: -15 }}>
                        <ScrollView
                            horizontal
                            showsHorizontalScrollIndicator={false}
                            contentContainerStyle={{ paddingHorizontal: 15 }}
                        >
                            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, marginRight: 10 }}>
                                {ArrivalData.map((data:any, index:any) => {
                                    return (
                                        <TouchableOpacity
                                            key={index}
                                            activeOpacity={0.5}
                                            onPress={() => handleTabPress(data)} 
                                            style={[{
                                                backgroundColor:colors.card,
                                                borderRadius:30,
                                                height: 40,
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                marginTop: 10,
                                                paddingHorizontal: 25,
                                                paddingVertical: 5
                                            },activeTab.key === data.key && {
                                                backgroundColor:COLORS.primary,
                                            }]}>
                                            <Text style={[{ ...FONTS.DKDisplayPatrol, fontSize: 16, color:colors.title },activeTab.key === data.key &&{color:COLORS.white}]}>{data.title}</Text>
                                        </TouchableOpacity>
                                    )
                                })}
                            </View>
                        </ScrollView>
                    </View>
                </View>

                {/* --- Lista de Productos Filtrados --- */}
                <View style={[GlobalStyleSheet.container, { marginHorizontal: 5, marginVertical: 5,paddingTop:0 }]}>
                    <View style={[GlobalStyleSheet.row]}>
                        {filteredProducts.length > 0 ? (
                            filteredProducts.map((data:ProductItem, index:any) => {
                                return (
                                    <View style={[GlobalStyleSheet.col50, { marginBottom: 20, }]} key={index}>
                                        <CardStyle1
                                            id={data.id}
                                            image={data.image}
                                            title={data.title}
                                            price={data.price}
                                            review={data.review}
                                            onPress1={() => addItemToWishList(data)}
                                            onPress={() => navigateToProductDetails(data)}
                                        />
                                    </View>
                                )
                            })
                        ) : (
                             <View style={{ padding: 20, width: '100%' }}>
                                <Text style={{ ...FONTS.fontSemiBold, color: colors.text, textAlign: 'center' }}>
                                    No hay productos disponibles en esta categoría o búsqueda.
                                </Text>
                            </View>
                        )}
                    </View>
                </View>
            </ScrollView>
            <BottomSheet2
                ref={sheetRef}
            />
        </SafeAreaView>
    )
}


export default Home;