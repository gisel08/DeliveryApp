// Archivo: MisOrdenes.tsx

import React, { useRef, useState } from 'react';
import { useTheme } from '@react-navigation/native';
import { View, Text, SafeAreaView, Animated, TouchableOpacity, Platform } from 'react-native';
import { COLORS, FONTS, SIZES } from '../../constants/theme';
import { GlobalStyleSheet } from '../../constants/StyleSheet';
// import Header from '../../layout/Header'; // Ya no se necesita
import { ScrollView } from 'react-native-gesture-handler';
import CardStyle3 from '../../components/Card/CardStyle3';
import { StackScreenProps } from '@react-navigation/stack';
import { RootStackParamList, OrderItem } from '../../Navigations/RootStackParamList'; 
import { IMAGES } from '../../constants/Images';
import { useDispatch, useSelector } from 'react-redux';
import { addTowishList } from '../../redux/reducer/wishListReducer';
import { Image } from 'react-native'; 

type MyorderScreenProps = StackScreenProps<RootStackParamList, 'Myorder'>;

const MisOrdenes = ({ navigation } : MyorderScreenProps) => {

    const scrollRef = useRef<any>();
    const [currentIndex, setCurrentIndex] = useState(0);
    const scrollX = useRef(new Animated.Value(0)).current;

    // LECTURA DE LAS ÓRDENES DESDE REDUX
    const pendingOrders: OrderItem[] = useSelector((state: any) => state.order?.pendingOrders || []);
    const completedOrders: OrderItem[] = useSelector((state: any) => state.order?.completedOrders || []);


    const onPressTouch = (val : any) => {
        setCurrentIndex(val)
        scrollRef.current?.scrollTo({
            x: SIZES.width * val,
            animated: true,
        });
    }

    const theme = useTheme();
    const { colors } : {colors : any } = theme;

    const dispatch = useDispatch();

    const addItemToWishList = (data: any) => {
        dispatch(addTowishList(data));
    }

    return (
        <SafeAreaView style={{ backgroundColor: colors.background, flex: 1 }}>
            
            {/* ⭐ NUEVA CABECERA CON LOGO CLICABLE Y BOTÓN DE ATRÁS ⭐ */}
            <View style={[GlobalStyleSheet.container, { padding: 0 }]}>
                <View
                    style={[{
                        shadowColor: 'rgba(50, 21, 17, 0.10)',
                        shadowOffset: { width: 0, height: 0 },
                        shadowOpacity: .1,
                        shadowRadius: 5,
                    }, Platform.OS === "ios" && { backgroundColor: colors.card }]}
                >
                    <View 
                        style={{ 
                            flexDirection: 'row', 
                            alignItems: 'center', 
                            justifyContent: 'space-between',
                            backgroundColor: colors.card,
                            paddingHorizontal: 15,
                            height: 60,
                        }}
                    >
                        {/* Botón de Atrás */}
                        <TouchableOpacity
                            onPress={() => navigation.goBack()}
                            style={{ padding: 5, marginRight: 10 }}
                        >
                            <Image
                                style={[GlobalStyleSheet.image, { tintColor: colors.text, height: 24, width: 24 }]}
                                source={IMAGES.back} 
                            />
                        </TouchableOpacity>

                        {/* LOGO que navega a Home */}
                        <TouchableOpacity
                            onPress={() => navigation.navigate('DrawerNavigation'as never)}
                            activeOpacity={0.8}
                            style={{ flex: 1 }} // Permite que ocupe espacio
                        >
                            <Image
                                style={{ resizeMode: 'contain', height: 25, width: 80 }}
                                source={IMAGES.logo}
                            />
                        </TouchableOpacity>
                        
                        {/* Título de la pantalla a la derecha */}
                        <View>
                            <Text style={{ ...FONTS.DKDisplayPatrol, fontSize: 18, color: colors.title }}>
                                MIS ÓRDENES
                            </Text>
                        </View>
                    </View>
                </View>
            </View>
            {/* ⭐ FIN DE CABECERA PERSONALIZADA ⭐ */}
            
            
            <View style={{ flex: 1 }}>
                <View style={GlobalStyleSheet.container}>
                    <View style={{ flexDirection: 'row', gap: 10, marginRight: 10 }}>
                        <TouchableOpacity
                            activeOpacity={0.7}
                            onPress={() => onPressTouch(0)}
                            style={[
                                GlobalStyleSheet.TouchableOpacity2, 
                                { 
                                    backgroundColor:colors.card 
                                },currentIndex === 0 && {
                                    backgroundColor:COLORS.primary,
                                }
                            ]}
                        >
                            <Text 
                                style={{ 
                                    ...FONTS.DKDisplayPatrol, 
                                    fontSize: 18, 
                                    color: currentIndex === 0 ? COLORS.card : colors.title,
                                }}
                            >En Curso</Text>
                        </TouchableOpacity>
                        
                        <TouchableOpacity
                            activeOpacity={0.7}
                            onPress={() => onPressTouch(1)}
                            style={[
                                GlobalStyleSheet.TouchableOpacity2, 
                                { 
                                    backgroundColor: colors.card
                                },currentIndex === 1 && {
                                    backgroundColor:COLORS.primary,
                                }
                            ]}
                        >
                            <Text 
                                style={{ 
                                    ...FONTS.DKDisplayPatrol, 
                                    fontSize: 18, 
                                    color: currentIndex === 1 ? COLORS.card : colors.title,
                                }}
                            >Completado</Text>
                        </TouchableOpacity>
                    </View>
                </View>

                <ScrollView
                    horizontal
                    pagingEnabled
                    showsHorizontalScrollIndicator={false}
                    ref={scrollRef}
                    onScroll={Animated.event(
                        [{ nativeEvent: { contentOffset: { x: scrollX } } }],
                        { useNativeDriver: false }
                    )}
                    onMomentumScrollEnd={(e:any) => {
                        if (e.nativeEvent.contentOffset.x.toFixed(0) == SIZES.width.toFixed(0)) {
                            setCurrentIndex(1)
                        } else if (e.nativeEvent.contentOffset.x.toFixed(0) == 0) {
                            setCurrentIndex(0)
                        } else {
                            setCurrentIndex(0)
                        }
                    }}
                >
                    {/* PESTAÑA: EN CURSO (PENDIENTE) */}
                    <View style={{ width: SIZES.width,flex:1 }}>
                        <View style={[GlobalStyleSheet.container, { paddingTop: 0,flex:1 }]}>
                            <View style={{ marginHorizontal: -15,paddingHorizontal:15,flex:1 }}>
                                <ScrollView
                                    showsVerticalScrollIndicator={false}
                                >
                                    {pendingOrders.length > 0 ? (
                                        pendingOrders.map((data: OrderItem, index: number) => {
                                            return (
                                                <CardStyle3
                                                    id={data.id}
                                                    key={index}
                                                    title={data.title}
                                                    image={data.image}
                                                    discount={data.price}
                                                    btntitel={"Rastrear Orden"}
                                                    review={data.review}
                                                    // NAVEGACIÓN CORREGIDA: Pasa el objeto de la orden
                                                    onPress={() => navigation.navigate('Trackorder', { orderData: data })}
                                                    onPress1={() => addItemToWishList(data)}
                                                />
                                            )
                                        })
                                    ) : (
                                        <View style={{ marginTop: 50, alignItems: 'center' }}>
                                            <Text style={{ ...FONTS.fontMedium, color: colors.text }}>No tienes órdenes pendientes.</Text>
                                        </View>
                                    )}
                                </ScrollView>
                            </View>
                        </View>
                    </View>

                    {/* PESTAÑA: COMPLETADO */}
                    <View style={{ width: SIZES.width,flex:1 }}>
                        <View style={[GlobalStyleSheet.container, { paddingTop: 0,flex:1 }]}>
                            <View style={{ marginHorizontal: -15,paddingHorizontal:15,flex:1 }}>
                                <ScrollView
                                    showsVerticalScrollIndicator={false}
                                >
                                    {completedOrders.length > 0 ? (
                                        completedOrders.map((data: OrderItem, index: number) => {
                                            return (
                                                <CardStyle3
                                                    id={data.id}
                                                    key={index}
                                                    title={data.title}
                                                    image={data.image}
                                                    discount={data.price}
                                                    btntitel={"Escribir Reseña"}
                                                    review={data.review}
                                                    onPress={() => navigation.navigate('WriteReview')}
                                                    onPress1={() => addItemToWishList(data)}
                                                />
                                            )
                                        })
                                    ) : (
                                        <View style={{ marginTop: 50, alignItems: 'center' }}>
                                            <Text style={{ ...FONTS.fontMedium, color: colors.text }}>No hay historial de órdenes completadas.</Text>
                                        </View>
                                    )}
                                </ScrollView>
                            </View>
                        </View>
                    </View>
                </ScrollView>
            </View>
        </SafeAreaView>
    )
}

export default MisOrdenes;