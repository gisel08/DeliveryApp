import { useTheme, useIsFocused } from '@react-navigation/native';
import React, { useState, useEffect } from 'react';
import { View, Text, SafeAreaView, Image, TouchableOpacity, SectionList, Platform, Alert, ActivityIndicator } from 'react-native';
import { GlobalStyleSheet } from '../../constants/StyleSheet';
import {  FONTS, COLORS } from '../../constants/theme';
import ListItem from '../../components/list/ListItem';
import { IMAGES } from '../../constants/Images';
import { StackScreenProps } from '@react-navigation/stack';
import { RootStackParamList } from '../../Navigations/RootStackParamList';
import { getAuth, onAuthStateChanged, signOut } from 'firebase/auth'; 
import { getFirestore, doc, onSnapshot } from 'firebase/firestore'; 
import app from '../../firebaseConfig'; 

const db = getFirestore(app);
const auth = getAuth(app);

interface UserProfile {
    uid: string;
    fullName: string;
    email: string;
    address?: string;          
    mobileNumber?: string;     
}

const btnData = [
    {
        title: "Mi Pedido",
        navigate: 'Myorder',
    },
    {
        title: "Lista de Deseos",
        navigate: 'Wishlist',
    },
    {
        title: "Cupones",
        navigate: 'Coupons',
    },
    {
        title: "Rastrear Pedido",
        navigate: 'Trackorder',
    },
]

const ListwithiconData = (userUid: string | null) => [
    {
        title: 'Configuración de Cuenta',
        data: [
            {
                icon: IMAGES.user2,
                title: "Editar Perfil",
                navigate: 'EditProfile'
            },
            {
                icon: IMAGES.card2,
                title: "Tarjetas Guardadas y Billetera",
                navigate: 'Payment'
            },
            {
                icon: IMAGES.map2,
                title: "Direcciones Guardadas",
                navigate: 'SavedAddresses'
            },
            {
                icon: IMAGES.translation,
                title: "Seleccionar Idioma",
                navigate: 'Language'
            },
            {
                icon: IMAGES.bell2,
                title: "Configuración de Notificaciones",
                navigate: 'Notification'
            },
            {
                icon: IMAGES.logout,
                title: "Cerrar Sesión", 
                action: 'LOGOUT', 
                hideIfGuest: true,
            },
        ].filter(item => !item.hideIfGuest || userUid),
    },
    {
        title: 'Mi Actividad',
        data: [
            {
                icon: IMAGES.star,
                title: "Reseñas",
                navigate: 'WriteReview'
            },
            {
                icon: IMAGES.comment,
                title: "Preguntas y Respuestas",
                navigate: 'Questions'
            },
        ],
    }
];

type ProfileScreenProps = StackScreenProps<RootStackParamList, 'Profile'>;

const Profile = ({ navigation } : ProfileScreenProps) => {

    const theme = useTheme();
    const { colors } : {colors : any } = theme;
    const isFocused = useIsFocused(); 

    const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
    const [loading, setLoading] = useState(true);

    const handleLogout = async () => {
        try {
            await signOut(auth);
            navigation.replace('SignIn'); 
        } catch (error) {
            console.error("Error al cerrar sesión:", error);
            Alert.alert("Error", "No se pudo cerrar la sesión.");
        }
    };

    useEffect(() => {
        let unsubscribeAuth: () => void;
        let unsubscribeFirestore: () => void = () => {};

        unsubscribeAuth = onAuthStateChanged(auth, (user) => {
            unsubscribeFirestore(); 
            
            if (user) {
                setLoading(true);
                const docRef = doc(db, "users", user.uid);
                
                unsubscribeFirestore = onSnapshot(docRef, (docSnap) => {
                    if (docSnap.exists()) {
                        const data = docSnap.data();
                        setUserProfile({
                            uid: user.uid,
                            fullName: data.fullName || data.name || user.email?.split('@')[0] || 'Usuario', 
                            email: user.email || data.email || 'N/A',
                            mobileNumber: data.mobileNumber || '', 
                            address: data.address || '',            
                        });
                    } else {
                        setUserProfile({
                            uid: user.uid,
                            fullName: user.email?.split('@')[0] || 'Nuevo Usuario',
                            email: user.email || 'N/A',
                            mobileNumber: '',
                            address: '',
                        });
                    }
                    setLoading(false);
                }, (error) => {
                    console.error("Error en onSnapshot (Profile):", error);
                    setLoading(false);
                });

            } else {
                setUserProfile(null);
                setLoading(false);
            }
        });

        return () => {
            unsubscribeAuth();
            unsubscribeFirestore();
        };
    }, []); 

    const handleItemPress = (item: any) => {
        if (item.action === 'LOGOUT') {
            handleLogout();
        } else if (item.navigate) {
            navigation.navigate(item.navigate);
        }
    };
    
    if (loading) {
        return (
            <SafeAreaView style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: colors.background }}>
                <ActivityIndicator size="large" color={COLORS.secondary} />
            </SafeAreaView>
        );
    }

    const userName = userProfile ? userProfile.fullName : 'Invitado';
    const sectionsData = ListwithiconData(userProfile?.uid || null);

    const profileImageSource = IMAGES.itemDetails8;

    return (
        <SafeAreaView style={{ backgroundColor: colors.background, flex: 1, }}>
            <View style={[GlobalStyleSheet.container,{padding:0}]}>
                <View
                    style={[{
                        shadowColor: 'rgba(50, 21, 17, 0.10)',
                        shadowOffset: { width: 0, height: 0 },
                        shadowOpacity: .1,
                        shadowRadius: 5,
                    }, Platform.OS === "ios" && { backgroundColor: colors.card, }]}
                >
                    <View 
                        style={{ 
                            flexDirection: 'row', 
                            alignItems: 'center', 
                            justifyContent: 'space-between',
                            backgroundColor:colors.card,
                            paddingHorizontal:15,
                            height:60,
                            borderBottomLeftRadius:20,
                            borderBottomRightRadius:20
                        }}
                    >
                        {/* ⭐ CÓDIGO CORREGIDO: Logo envuelto en TouchableOpacity para navegar a 'Home' ⭐ */}
                        <TouchableOpacity
                            onPress={() => navigation.navigate('Home')}
                            activeOpacity={0.8}
                        >
                            <Image
                                style={{ resizeMode: 'contain'}}
                                source={IMAGES.logo}
                            />
                        </TouchableOpacity>
                        {/* ⭐ FIN DEL CÓDIGO CORREGIDO ⭐ */}
                        
                        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                            <TouchableOpacity
                                onPress={() => navigation.navigate('Notification')}
                                style={{ padding: 5 }}
                            >
                                <Image
                                    style={[GlobalStyleSheet.image, { tintColor: colors.text }]}
                                    source={IMAGES.bell}
                                />
                            </TouchableOpacity>
                            <TouchableOpacity
                                onPress={() => navigation.navigate('Search')}
                                style={{ padding: 5 }}
                            >
                                <Image
                                    style={[GlobalStyleSheet.image, { tintColor: colors.text }]}
                                    source={IMAGES.search}
                                />
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </View>
            <View style={[GlobalStyleSheet.container, { flex: 1 }]}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, paddingBottom:20 }}>
                    <View style={{ height: 60, width: 60, borderRadius: 30, backgroundColor: COLORS.white, alignItems: 'center', justifyContent: 'center' }}>
                        <Image
                            style={{ height: 55, width: 55, borderRadius: 30 }}
                            source={profileImageSource}
                        />
                    </View>
                    <View>
                        <Text style={{ ...FONTS.DKDisplayPatrol, fontSize: 28, color: colors.title}}>
                           Hola,
                           <Text style={{ ...FONTS.DKDisplayPatrol,color:COLORS.secondary }}> {userName}</Text>
                        </Text>
                        <Text style={{ ...FONTS.fontRegular, fontSize: 14, color: colors.text }}>
                            {userProfile?.email || 'N/A'}
                        </Text>
                        {userProfile?.mobileNumber ? (
                            <Text style={{ ...FONTS.fontRegular, fontSize: 14, color: colors.text }}>
                                Tel: {userProfile.mobileNumber}
                            </Text>
                        ) : null}
                        {userProfile?.address ? (
                            <Text style={{ ...FONTS.fontRegular, fontSize: 14, color: colors.text }} numberOfLines={1}>
                                Dir: {userProfile.address}
                            </Text>
                        ) : null}
                    </View>
                </View>
                <View style={[GlobalStyleSheet.row]}>
                    {btnData.map((data:any, index:any) => {
                        return (
                            <View key={index} style={[GlobalStyleSheet.col50, { marginBottom: 10 }]}>
                                <TouchableOpacity
                                    activeOpacity={0.8}
                                    onPress={() => navigation.navigate(data.navigate)}
                                    style={{
                                        height: 48,
                                        backgroundColor: colors.card,
                                        borderRadius:15,
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                    }}
                                >
                                    <Text style={{ ...FONTS.DKDisplayPatrol, fontSize: 16, color: colors.title}}>{data.title}</Text>
                                </TouchableOpacity>
                            </View>
                        )
                    })}
                </View>
                <View style={{ marginHorizontal: -15, flex: 1 }}>
                    <SectionList
                        sections={sectionsData}
                        keyExtractor={(item:any, index:any) => item.title + index}
                        renderItem={({ item } : any) => (
                            <ListItem
                                icon={
                                    <Image
                                        style={{
                                            height: 20,
                                            width: 20,
                                            tintColor: item.action === 'LOGOUT' ? COLORS.danger : COLORS.primary, 
                                            resizeMode: 'contain',
                                        }}
                                        source={item.icon}
                                    />
                                }
                                title={item.title}
                                onPress={() => handleItemPress(item)} 
                            />
                        )}
                        renderSectionHeader={({ section: { title } }) => (
                            <Text style={{ ...FONTS.DKDisplayPatrol, fontSize: 20, color: colors.title, paddingLeft: 20, paddingBottom: 10, paddingTop: 20,backgroundColor:colors.background }}>{title}</Text>
                        )}
                    />
                </View>
            </View>
        </SafeAreaView>
    )
}

export default Profile;

