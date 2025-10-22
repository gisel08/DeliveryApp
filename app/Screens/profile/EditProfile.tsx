import { View, Text, SafeAreaView, Image, TouchableOpacity, Platform, Alert, ActivityIndicator } from 'react-native'
import React, { useState, useEffect } from 'react'
import { useTheme } from '@react-navigation/native'
import Header from '../../layout/Header'; // Asumiendo que usas tu componente Header
import { GlobalStyleSheet } from '../../constants/StyleSheet';
import { COLORS, FONTS } from '../../constants/theme';
import CustomInput from '../../components/Input/CustomInput';
import Button from '../../components/Button/Button';
import { ScrollView } from 'react-native-gesture-handler';
import { IMAGES } from '../../constants/Images';
import { StackScreenProps } from '@react-navigation/stack';
import { RootStackParamList } from '../../Navigations/RootStackParamList';

//  IMPORTACIONES DE FIREBASE
import { getFirestore, doc, setDoc, getDoc } from 'firebase/firestore'; 
import { getAuth, onAuthStateChanged } from 'firebase/auth'; 

import app from '../../firebaseConfig'; 

const db = getFirestore(app);
const auth = getAuth(app);


type EditProfileScreenProps = StackScreenProps<RootStackParamList, 'EditProfile'>;

const EditProfile = ({ navigation } : EditProfileScreenProps) => {

    const [fullName, setFullName] = useState('');
    const [mobileNumber, setMobileNumber] = useState('');
    const [email, setEmail] = useState('');
    const [location, setLocation] = useState('');
    const [loading, setLoading] = useState(false);
    const [isAuthReady, setIsAuthReady] = useState(false); 
    
    //  NUEVOS ESTADOS PARA LA IMAGEN
    const [currentProfileImageUrl, setCurrentProfileImageUrl] = useState<string>('');
    // const [profileImageUri, setProfileImageUri] = useState<string>(''); // Si fueras a implementar la subida

    const theme = useTheme();
    const { colors } : {colors : any } = theme;

    // 1. FUNCIÓN PARA CARGAR DATOS EXISTENTES AL INICIAR
    const fetchUserData = async (userId: string) => {
        try {
            setLoading(true);
            const docRef = doc(db, "users", userId);
            const docSnap = await getDoc(docRef);

            const userEmail = auth.currentUser?.email || '';

            if (docSnap.exists()) {
                const data = docSnap.data();
                setFullName(data.fullName || data.name || ''); 
                setMobileNumber(data.mobileNumber || '');
                setEmail(data.email || userEmail); 
                setLocation(data.address || ''); 
                setCurrentProfileImageUrl(data.profileImageUrl || ''); //  CARGA LA URL ACTUAL
            } else {
                 setEmail(userEmail);
                 setCurrentProfileImageUrl(''); //  SI NO HAY DOCUMENTO, LA URL ES VACÍA
            }
        } catch (error) {
            console.error("Error fetching user data:", error);
        } finally {
            setLoading(false);
        }
    };
    
    // Ejecutamos la carga de datos y el listener de autenticación
    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (user) => {
            if (user) {
                fetchUserData(user.uid);
            } else {
                setEmail('');
                setFullName('');
                setCurrentProfileImageUrl('');
            }
            setIsAuthReady(true);
        });

        return () => unsubscribe();
    }, []);

    // 2. FUNCIÓN PARA GUARDAR EN FIRESTORE
    const updateProfile = async () => {
        const user = auth.currentUser;

        if (!user) {
            Alert.alert("Error", "Debes estar logueado para actualizar el perfil.");
            return;
        }

        setLoading(true);

        try {
            const updateData = {
                fullName: fullName.trim(),
                mobileNumber: mobileNumber.trim(),
                address: location.trim(),
                profileImageUrl: currentProfileImageUrl, //  GUARDA LA URL ACTUAL (para que no se pierda)
                // NO se actualiza el email aquí (es solo lectura)
            };

            await setDoc(doc(db, "users", user.uid), updateData, { merge: true }); 

            Alert.alert("Éxito", "Perfil actualizado correctamente!");
            
            navigation.navigate('DrawerNavigation', { screen: 'Profile' }); 
            
        } catch (error) {
            console.error("Error al actualizar perfil:", error);
            Alert.alert("Error", "Hubo un problema al guardar los datos.");
        } finally {
            setLoading(false); 
        }
    };
    
    // Determina la fuente de la imagen
    const profileAvatarSource = currentProfileImageUrl 
        ? { uri: currentProfileImageUrl } 
        : IMAGES.itemDetails8;


    if (!isAuthReady || loading) {
        return (
            <SafeAreaView style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: colors.background }}>
                <ActivityIndicator size="large" color={COLORS.secondary} />
            </SafeAreaView>
        );
    }

    return (
        <SafeAreaView style={{ backgroundColor: colors.background, flex: 1 }}>
            <Header
                title={"Edit Profile"}
                leftIcon={'back'}               
            />
            <ScrollView>
                <View style={[GlobalStyleSheet.container, { flex: 1 }]}>
                    {/* SECCIÓN DE FOTO DE PERFIL */}
                    <View style={{ alignItems: 'center', marginTop: 20 }}>
                        <View style={{ borderWidth: 2, borderColor:COLORS.secondary, height: 150, width: 150, borderRadius: 150, alignItems: 'center', justifyContent: 'center' }}>
                            <Image
                                style={{ height: 140, width: 140, borderRadius: 100 }}
                                source={profileAvatarSource} // ⭐ FUENTE DINÁMICA
                            />
                        </View>
                        <TouchableOpacity 
                            activeOpacity={0.9} 
                            style={{ height: 45, width: 45, borderRadius: 45, backgroundColor: colors.background, alignItems: 'center', justifyContent: 'center', position: 'absolute', bottom: 0, right: 120 }}
                            // Muestra alerta sobre Storage, ya que no se puede subir
                            onPress={() => Alert.alert("Información", "La subida de imágenes de perfil requiere actualizar el plan de Firebase para usar Storage.")}
                        >
                            <View style={{ height: 40, width: 40, borderRadius: 40, alignItems: 'center', justifyContent: 'center', backgroundColor:COLORS.secondary }}>
                                <Image
                                    style={{ height: 18, width: 18, resizeMode: 'contain', tintColor:COLORS.white }}
                                    source={IMAGES.write}
                                />
                            </View>
                        </TouchableOpacity>
                    </View>
                    
                    {/* INPUTS CON VALORES Y HANDLERS */}
                    <View style={{ marginBottom: 15, marginTop: 30 }}>
                        <Text style={{ ...FONTS.fontMedium, fontSize: 15, color: colors.text, marginBottom: 5,textTransform:'uppercase' }}>Full Name</Text>
                        <CustomInput
                            onChangeText={setFullName}
                            value={fullName}
                        />
                    </View>
                    <View style={{ marginBottom: 15 }}>
                        <Text style={{ ...FONTS.fontMedium, fontSize: 15, color: colors.text, marginBottom: 5,textTransform:'uppercase' }}>Mobile Number</Text>
                        <CustomInput
                            onChangeText={setMobileNumber}
                            value={mobileNumber}
                            keyboardType={'number-pad'}
                        />
                    </View>
                    <View style={{ marginBottom: 15 }}>
                        <Text style={{ ...FONTS.fontMedium, fontSize: 15, color: colors.text, marginBottom: 5,textTransform:'uppercase' }}>Email</Text>
                        <CustomInput
                            onChangeText={setEmail}
                            value={email}
                            editable={false} 
                        />
                    </View>
                    <View style={{ marginBottom: 15 }}>
                        <Text style={{ ...FONTS.fontMedium, fontSize: 15, color: colors.text, marginBottom: 5,textTransform:'uppercase' }}>Location</Text>
                        <CustomInput
                            onChangeText={setLocation}
                            value={location}
                        />
                    </View>
                </View>
            </ScrollView>
            <View style={{ height: 88, width: '100%', backgroundColor:theme.dark ? colors.background : colors.card,borderTopLeftRadius:20,borderTopRightRadius:20 }}>
                <View style={[GlobalStyleSheet.container, { paddingHorizontal: 10, marginTop: 20, paddingTop: 0 }]}> 
                    <Button
                        title={loading ? "Updating..." : "Update Profile"}
                        color={theme.dark ? COLORS.white :COLORS.primary}
                        text={colors.card}
                        onPress={updateProfile}
                        disabled={loading || !isAuthReady}
                        btnRounded
                    />
                </View>
            </View>
        </SafeAreaView>
    )
}

export default EditProfile;
