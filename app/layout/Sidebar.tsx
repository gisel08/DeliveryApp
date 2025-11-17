import React, { useState, useEffect } from 'react';
import { Image, ScrollView, Text, TouchableOpacity, View, ActivityIndicator } from 'react-native';
import { useTheme } from '@react-navigation/native';
import Feather from 'react-native-vector-icons/Feather';
import { COLORS, FONTS } from '../constants/theme';
import ThemeBtn from '../components/ThemeBtn';
import { IMAGES } from '../constants/Images';

// Importaciones de Firebase (necesarias para la autenticación y datos)
import { getAuth, onAuthStateChanged, signOut, User } from 'firebase/auth'; 
import { getFirestore, doc, onSnapshot } from 'firebase/firestore'; 
import app from '../firebaseConfig'; 

const db = getFirestore(app);
const auth = getAuth(app);

interface UserProfile {
    uid: string;
    fullName: string;
    email: string;
}

const PASTEL_BACKGROUND = '#F0F8FF'; 

const Sidebar = ({navigation} : any) => {

    const theme = useTheme();
    const { colors } : {colors : any } = theme;

    // --- ⭐ LÓGICA DE FIREBASE ⭐ ---
    const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        let unsubscribeAuth: () => void;
        let unsubscribeFirestore: () => void = () => {};

        unsubscribeAuth = onAuthStateChanged(auth, (user) => {
            unsubscribeFirestore(); 
            
            if (user) {
                const docRef = doc(db, "users", user.uid);
                
                unsubscribeFirestore = onSnapshot(docRef, (docSnap) => {
                    if (docSnap.exists()) {
                        const data = docSnap.data();
                        setUserProfile({
                            uid: user.uid,
                            fullName: data.fullName || user.email?.split('@')[0] || 'Usuario', 
                            email: user.email || 'N/A',
                        });
                    } else {
                        // Usuario autenticado pero sin documento de perfil en Firestore
                        setUserProfile({
                            uid: user.uid,
                            fullName: user.email?.split('@')[0] || 'Usuario',
                            email: user.email || 'N/A',
                        });
                    }
                    setLoading(false);
                }, (error) => {
                    console.error("Error en onSnapshot (Sidebar):", error);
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

    const handleLogout = async () => {
        try {
            await signOut(auth);
            // Navegar a la pantalla de inicio de sesión después de cerrar sesión
            navigation.replace('SignIn'); 
        } catch (error) {
            console.error("Error al cerrar sesión:", error);
            // Considerar una alerta nativa o un modal de error aquí.
        }
    };
    
    const userName = userProfile ? userProfile.fullName : 'Invitado';
    const userEmail = userProfile ? userProfile.email : 'Iniciar Sesión';

    // --- LISTA DE NAVEGACIÓN EN ESPAÑOL ---
    const navItem = [
        {
            icon: IMAGES.home,
            name: "Inicio",
            navigate: "BottomNavigation",
        },
        {
            icon: IMAGES.producta,
            name: "Productos",
            navigate: "Products",
        },
        {
            icon: IMAGES.components,
            name: "Componentes",
            navigate: "Components",
        },
        {
            icon: IMAGES.star,
            name: "Destacados",
            navigate: "WriteReview",
        },
        {
            icon: IMAGES.heart2,
            name: "Lista de Deseos",
            navigate: "Wishlist",
        },
        {
            icon: IMAGES.order,
            name: "Mis Órdenes",
            navigate: 'Myorder',
        },
        {
            icon: IMAGES.shopping,
            name: "Mi Carrito",
            navigate: 'MyCart',
        },
        {
            icon: IMAGES.chat,
            name: "Chat",
            navigate: 'Chat',
        },
        {
            icon: IMAGES.user2,
            name: "Perfil",
            navigate: "Profile",
        },
        // Mostrar Cerrar Sesión solo si el usuario está autenticado
        userProfile ? {
            icon: IMAGES.logout,
            name: "Cerrar Sesión",
            action: 'LOGOUT',
        } : null,
    ].filter((item) => item !== null); // Filtramos el 'null' si no hay usuario

    if (loading) {
        return (
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: PASTEL_BACKGROUND }}>
                <ActivityIndicator size="large" color={COLORS.secondary} />
            </View>
        );
    }
    
    return (
        <View style={{ flex: 1, backgroundColor: PASTEL_BACKGROUND }}>
            <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
                <View
                    style={{
                        paddingTop: 30,
                        paddingHorizontal: 20,
                        borderBottomWidth: 1,
                        borderColor: colors.border,
                        paddingBottom: 20,
                        marginBottom: 15,
                        alignItems: 'flex-start',
                    }}
                >
                    <View style={{
                        flexDirection: 'row',
                    }}>
                        <View style={{
                            alignItems: 'flex-start',
                            flex: 1,
                        }}>
                            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
                                <Image
                                    style={{ height: 60, width: 60, resizeMode: 'contain', borderRadius: 20 }}
                                    source={IMAGES.itemDetails8} // Imagen fija, no se cambia
                                />
                                <View>
                                    {/* Nombre del Usuario */}
                                    <Text style={{ ...FONTS.DKDisplayPatrol, fontSize:24, color: colors.title }}>{userName}</Text>
                                    {/* Correo del Usuario */}
                                    <Text style={{ ...FONTS.fontRegular, fontSize: 16, color: colors.text }}>{userEmail}</Text>
                                </View>
                            </View>
                        </View>
                        <View style={{ right: 0, top: -10 }}>
                            <ThemeBtn />
                        </View>
                    </View>
                </View>

                <View style={{ flex: 1 }}>
                    {navItem.map((data: any, index: number) => {
                        return (
                            <TouchableOpacity
                                onPress={() => {
                                    if (data.action === 'LOGOUT') {
                                        handleLogout();
                                    } else if (data.navigate === "Account") {
                                        navigation.navigate('BottomNavigation', { screen: data.navigate });
                                    } else if (data.navigate) {
                                        navigation.navigate(data.navigate);
                                    }
                                    navigation.closeDrawer();
                                }}
                                key={index}
                                style={{
                                    flexDirection: 'row',
                                    alignItems: 'center',
                                    paddingHorizontal: 20,
                                    paddingVertical: 14,
                                    backgroundColor: index % 2 === 0 ? 'rgba(0,0,0,0.03)' : 'transparent',
                                }}
                            >
                                <View style={{ marginRight: 15 }}>
                                    <Image
                                        style={{ 
                                            height: 20, 
                                            width: 20, 
                                            resizeMode: 'contain', 
                                            // Íconos en color de título/texto para contraste con fondo pastel
                                            tintColor: data.action === 'LOGOUT' ? COLORS.danger : colors.title 
                                        }}
                                        source={data.icon}
                                    />
                                </View>
                                <Text style={{ ...FONTS.DKDisplayPatrol, fontSize: 20, color: data.action === 'LOGOUT' ? COLORS.danger : colors.title, flex: 1 }}>{data.name}</Text>
                                <Feather size={16} color={data.action === 'LOGOUT' ? COLORS.danger : colors.title} name='chevron-right' />
                            </TouchableOpacity>
                        )
                    })}
                </View>

                <View
                    style={{
                        paddingHorizontal: 20,
                        paddingVertical: 20,
                        marginTop: 10,
                        borderTopWidth: 1,
                        borderTopColor: colors.border
                    }}
                >
                    <Text style={{ ...FONTS.fontSemiBold, fontSize: 16, color:colors.title, marginBottom: 4 }}>BakeRon<Text style={{ ...FONTS.fontRegular, fontSize: 16 ,color:colors.title}}> Tienda de Moda</Text></Text>
                    <Text style={{ ...FONTS.fontRegular, fontSize: 16, color: colors.text }}>Versión de App 5.0</Text>
                </View>
            </ScrollView>
        </View>
    );
};

export default Sidebar;