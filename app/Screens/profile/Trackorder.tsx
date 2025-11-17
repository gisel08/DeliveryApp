import { useTheme, StackScreenProps } from '@react-navigation/native';
import React from 'react';
import { View, Text, Image, TouchableOpacity, SafeAreaView, Platform } from 'react-native'
import {FONTS, COLORS } from '../../constants/theme';
import { GlobalStyleSheet } from '../../constants/StyleSheet';
import CardStyle3 from '../../components/Card/CardStyle3';
import { ScrollView } from 'react-native-gesture-handler';
import { IMAGES } from '../../constants/Images';
import { RootStackParamList, OrderItem } from '../../Navigations/RootStackParamList';
import moment from 'moment';

// El componente Header ya no se importa si lo reemplazamos
// import Header from '../../layout/Header';

type TrackorderScreenProps = StackScreenProps<RootStackParamList, 'Trackorder'>;

const Trackorder = ({ route, navigation }: TrackorderScreenProps) => {

    const theme = useTheme();
    const { colors } : {colors : any } = theme;

    const orderData: OrderItem | undefined = route.params?.orderData; 
    
    // ⭐ MANEJO DE AUSENCIA DE DATOS: Muestra un mensaje de error claro
    if (!orderData) {
        return (
            <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }}>
                 {/* CABECERA PERSONALIZADA PARA PANTALLAS SIN DATA */}
                 <View style={[GlobalStyleSheet.container, { padding: 0 }]}>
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
                        <TouchableOpacity onPress={() => navigation.navigate('DrawerNavigation')} activeOpacity={0.8}>
                            <Image style={{ resizeMode: 'contain', height: 25, width: 80 }} source={IMAGES.logo} />
                        </TouchableOpacity>
                        
                        <Text style={{ ...FONTS.DKDisplayPatrol, fontSize: 18, color: colors.title }}>
                            SEGUIMIENTO DE ORDEN
                        </Text>
                        
                        <TouchableOpacity onPress={() => navigation.goBack()} style={{ padding: 5 }}>
                            {/* Usamos una 'X' o un ícono de flecha atrás si quieres cerrar */}
                            <Image
                                style={[GlobalStyleSheet.image, { tintColor: colors.text, height: 20, width: 20 }]}
                                source={IMAGES.close || IMAGES.back} // Asumiendo que tienes IMAGES.close o IMAGES.back
                            />
                        </TouchableOpacity>
                    </View>
                </View>
                
                <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 }}>
                    <Text style={{...FONTS.DKDisplayPatrol, color: colors.title, fontSize: 22, textAlign: 'center'}}>
                        ¡Oops! No se encontró información de la orden para rastrear.
                    </Text>
                    <TouchableOpacity onPress={() => navigation.goBack()} style={{ marginTop: 30, padding: 10, backgroundColor: COLORS.primary, borderRadius: 10 }}>
                        <Text style={{ ...FONTS.fontMedium, color: COLORS.white }}>Volver</Text>
                    </TouchableOpacity>
                </View>
            </SafeAreaView>
        );
    }
    
    // Si orderData existe, el código procede
    const orderPlacedDate = moment(orderData.id, 'x').format('DD MMM YYYY'); 
    
    // Simulamos los pasos de seguimiento (en español)
    const trackingSteps = [
        { title: "Orden Recibida", text: "Hemos recibido su pedido", date: orderPlacedDate, completed: true },
        { title: "Orden Confirmada", text: "Su pedido ha sido confirmado", date: orderPlacedDate, completed: true },
        { title: "Orden Procesada", text: "Estamos preparando su pedido", date: orderPlacedDate, completed: false },
        { title: "Listo para Enviar", text: "Su pedido está listo para ser enviado", date: orderPlacedDate, completed: false },
        { title: "En Reparto", text: "Su pedido está en camino", date: orderPlacedDate, completed: false },
    ];


    return (
        <SafeAreaView style={{ backgroundColor: colors.background, flex: 1 }}>
            
            {/* ⭐ CABECERA PERSONALIZADA CON LOGO CLICABLE A HOME ⭐ */}
            <View style={[GlobalStyleSheet.container, { padding: 0 }]}>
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
                    {/* LOGO QUE REGRESA A HOME */}
                    <TouchableOpacity onPress={() => navigation.navigate('DrawerNavigation')} activeOpacity={0.8}>
                        <Image style={{ resizeMode: 'contain', height: 25, width: 80 }} source={IMAGES.logo} />
                    </TouchableOpacity>
                    
                    {/* TÍTULO */}
                    <Text style={{ ...FONTS.DKDisplayPatrol, fontSize: 18, color: colors.title }}>
                        SEGUIMIENTO DE ORDEN
                    </Text>
                    
                    {/* BOTÓN DE BACK (REEMPLAZANDO EL LADO DERECHO O LEFT ICON DEL HEADER) */}
                    <TouchableOpacity onPress={() => navigation.goBack()} style={{ padding: 5 }}>
                        <Image
                            style={[GlobalStyleSheet.image, { tintColor: colors.text, height: 24, width: 24 }]}
                            source={IMAGES.back} // Usamos IMAGES.back o una flecha de regresar
                        />
                    </TouchableOpacity>
                </View>
            </View>
            {/* ⭐ FIN DE CABECERA PERSONALIZADA ⭐ */}


            <ScrollView contentContainerStyle={{paddingBottom:100}}>
                <View style={GlobalStyleSheet.container}>
                    <View style={{ marginHorizontal: -15, paddingHorizontal:15 }}>
                        <CardStyle3
                            id={orderData.id}
                            title={orderData.title}
                            price={orderData.price}
                            image={orderData.image}
                            review={orderData.review}
                            grid
                        />
                    </View>
                    <View style={{ marginTop: 20, marginBottom: 20 }}>
                        <Text style={{ ...FONTS.DKDisplayPatrol, fontSize: 18, color: colors.title,textTransform:'uppercase' }}>Estado del Envío</Text>
                    </View>
                    
                    {trackingSteps.map((step, index) => {
                        const isCompleted = step.completed;
                        const isLast = index === trackingSteps.length - 1;
                        const primaryColor = isCompleted ? COLORS.primary : colors.title;
                        const secondaryColor = isCompleted ? COLORS.primary : (theme.dark ? colors.border : COLORS.primary);
                        const iconSource = IMAGES.check2;

                        return (
                            <View key={index} style={{ marginBottom: isLast ? 0 : 40 }}>
                                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 20 }}>
                                    
                                    {isCompleted ? (
                                        <Image
                                            style={{ height: 24, width: 24, resizeMode: 'contain', tintColor: COLORS.primary }}
                                            source={iconSource}
                                        />
                                    ) : (
                                        <View style={{ height: 24, width: 24, borderWidth: 2, borderColor: secondaryColor, borderRadius: 24, backgroundColor: colors.card }}>
                                        </View>
                                    )}

                                    <View>
                                        <Text style={{ ...FONTS.DKDisplayPatrol, fontSize: 16, color: primaryColor, textTransform: 'uppercase' }}>
                                            {step.title}
                                            <Text style={{ ...FONTS.fontMedium, fontSize: 14, color: colors.title, opacity: 0.20 }}>
                                                {"  "}{step.date}
                                            </Text>
                                        </Text>
                                        <Text style={{ ...FONTS.fontRegular, fontSize: 15, color: colors.title }}>
                                            {step.text}
                                        </Text>
                                    </View>
                                </View>
                                
                                {!isLast && (
                                    <View 
                                        style={{ 
                                            height: 60, 
                                            width: 2, 
                                            backgroundColor: secondaryColor, 
                                            position: 'absolute', 
                                            left: 11, 
                                            top: 33 
                                        }}
                                    />
                                )}
                            </View>
                        );
                    })}
                    
                </View>
            </ScrollView>
        </SafeAreaView>
    )
}

export default Trackorder;