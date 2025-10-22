import { useTheme, useIsFocused } from '@react-navigation/native';
import React, { useState, useEffect } from 'react';
import { View, Text, SafeAreaView, Image, TouchableOpacity, SectionList, Platform, Alert, ActivityIndicator } from 'react-native';
import { GlobalStyleSheet } from '../../constants/StyleSheet';
import {  FONTS, COLORS } from '../../constants/theme';
import ListItem from '../../components/list/ListItem';
import { IMAGES } from '../../constants/Images';
import { StackScreenProps } from '@react-navigation/stack';
import { RootStackParamList } from '../../Navigations/RootStackParamList';

// IMPORTACIONES DE FIREBASE
import { getAuth, onAuthStateChanged, signOut } from 'firebase/auth'; 
import { getFirestore, doc, onSnapshot } from 'firebase/firestore'; 

import app from '../../firebaseConfig'; 

const db = getFirestore(app);
const auth = getAuth(app);


// --- TIPOS DE DATOS DEL USUARIO (Actualizados) ---
interface UserProfile {
    uid: string;
    fullName: string;
    email: string;
    address?: string;          
    mobileNumber?: string;     
}

const btnData = [
    {
        title: "Your Order",
        navigate: 'Myorder',
    },
    {
        title: "Wishlist",
        navigate: 'Wishlist',
    },
    {
        title: "Coupons",
        navigate: 'Coupons',
    },
    {
        title: "Track Order",
        navigate: 'Trackorder',
    },
]

const ListwithiconData = (userUid: string | null) => [
    {
        title: 'Account Settings',
        data: [
            {
                icon: IMAGES.user2,
                title: "Edit Profile",
                navigate: 'EditProfile'
            },
            {
                icon: IMAGES.card2,
                title: "Saved Cards & Wallet",
                navigate: 'Payment'
            },
            {
                icon: IMAGES.map2,
                title: "Saved Addresses",
                navigate: 'SavedAddresses'
            },
            {
                icon: IMAGES.translation,
                title: "Select Language",
                navigate: 'Language'
            },
            {
                icon: IMAGES.bell2,
                title: "Notifications Settings",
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
        title: 'My Activity',
        data: [
            {
                icon: IMAGES.star,
                title: "Reviews",
                navigate: 'WriteReview'
            },
            {
                icon: IMAGES.comment,
                title: "Questions & Answers",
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

    // --- EFECTO de Carga de Datos y Autenticación ---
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
                            // Se elimina profileImageUrl
                        });
                    } else {
                        // El usuario está logueado pero su documento no existe
                        setUserProfile({
                            uid: user.uid,
                            fullName: user.email?.split('@')[0] || 'Nuevo Usuario',
                            email: user.email || 'N/A',
                            mobileNumber: '',
                            address: '',
                            // Se elimina profileImageUrl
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

    // Se mantiene la imagen de placeholder estática ya que la dinámica se eliminó.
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
                        <Image
                            style={{ resizeMode: 'contain'}}
                            source={IMAGES.logo}
                        />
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
                    {/* Contenedor de Imagen de Perfil (usando placeholder) */}
                    <View style={{ height: 60, width: 60, borderRadius: 30, backgroundColor: COLORS.white, alignItems: 'center', justifyContent: 'center' }}>
                        <Image
                            style={{ height: 55, width: 55, borderRadius: 30 }}
                            source={profileImageSource} // Placeholder estático
                        />
                    </View>
                    <View>
                        <Text style={{ ...FONTS.DKDisplayPatrol, fontSize: 28, color: colors.title}}>
                           Hello,
                           <Text style={{ ...FONTS.DKDisplayPatrol,color:COLORS.secondary }}> {userName}</Text>
                        </Text>
                        <Text style={{ ...FONTS.fontRegular, fontSize: 14, color: colors.text }}>
                            {userProfile?.email || 'N/A'}
                        </Text>
                        {/* Mostrar Teléfono si existe */}
                        {userProfile?.mobileNumber ? (
                            <Text style={{ ...FONTS.fontRegular, fontSize: 14, color: colors.text }}>
                                Tel: {userProfile.mobileNumber}
                            </Text>
                        ) : null}
                        {/* Mostrar Dirección si existe */}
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
