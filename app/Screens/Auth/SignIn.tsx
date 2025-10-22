import { useTheme } from '@react-navigation/native';
import React, { useState } from 'react';
import { View, Text, Image, TouchableOpacity, SafeAreaView, StyleSheet } from 'react-native';
import { FONTS, COLORS } from '../../constants/theme';
import { GlobalStyleSheet } from '../../constants/StyleSheet';
import CustomInput from '../../components/Input/CustomInput';
import Button from '../../components/Button/Button';
import SocialBtn from '../../components/Socials/SocialBtn';
import {FontAwesome} from '@expo/vector-icons';
import { ScrollView } from 'react-native-gesture-handler';
import { IMAGES } from '../../constants/Images';
import { StackScreenProps } from '@react-navigation/stack';
import { RootStackParamList } from '../../Navigations/RootStackParamList';

// IMPORTS DE FIREBASE
import { signInWithEmailAndPassword } from 'firebase/auth';
// ⭐ CAMBIO CLAVE DE RUTA: ASUMIENDO QUE firebaseConfig.ts ESTÁ EN LA RAÍZ DEL PROYECTO
import { auth } from '../../firebaseConfig'; 

type SignInScreenProps = StackScreenProps<RootStackParamList, 'SignIn'>;

const SignIn = ({ navigation } : SignInScreenProps) => {

    const theme = useTheme();
    const { colors } : {colors : any} = theme;
    
    // --- ESTADOS DE LA APLICACIÓN ---
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [errorMessage, setErrorMessage] = useState("");
    const [loading, setLoading] = useState(false);

    // Estados de enfoque
    const [isFocused , setisFocused] = useState(false);
    const [isFocused2 , setisFocused2] = useState(false);

    
    // --- LÓGICA CLAVE: COMPROBAR SI EL BOTÓN DEBE ESTAR DESHABILITADO ---
    // El botón se deshabilita si el email o la contraseña están vacíos después de limpiar espacios.
    const isButtonDisabled = !email.trim() || !password.trim() || loading;
    

    // --- FUNCIÓN DE INICIO DE SESIÓN CON MANEJO DE ERRORES DE FIREBASE ---
    const handleSignIn = async () => {
        setLoading(true);
        setErrorMessage("");

        // LIMPIAR ESPACIOS EN BLANCO Y PREPARAR DATOS PARA EL USO
        const trimmedEmail = email.trim();
        const trimmedPassword = password.trim();

        // Esta validación sigue siendo necesaria para dar el mensaje de error al usuario
        if (!trimmedEmail || !trimmedPassword) { 
            setErrorMessage("Por favor, ingresa tu correo electrónico y contraseña.");
            setLoading(false);
            return;
        }

        try {
            if (!auth) {
                // Mensaje de depuración por si la importación falla
                throw new Error("El servicio de autenticación de Firebase no está inicializado. Revisa la ruta de importación.");
            }

            // 1. INTENTAR INICIAR SESIÓN CON FIREBASE (usando los valores limpios)
            await signInWithEmailAndPassword(auth, trimmedEmail, trimmedPassword);
            
            // 2. INICIO DE SESIÓN EXITOSO: NAVEGAR
            navigation.navigate('DrawerNavigation', { screen: 'Home' });

        } catch (error: any) {
            
            console.log("DEBUG: Error de inicio de sesión:", error);
            let friendlyMessage = "Error al iniciar sesión. Verifica tus credenciales.";
            
            if (error.code) {
                switch (error.code) {
                    case 'auth/user-not-found':
                    case 'auth/wrong-password':
                    case 'auth/invalid-credential':
                        friendlyMessage = "Credenciales incorrectas. El email o la contraseña no coinciden.";
                        break;
                    case 'auth/invalid-email':
                        friendlyMessage = "El formato del correo electrónico no es válido.";
                        break;
                    case 'auth/user-disabled':
                        friendlyMessage = "Tu cuenta ha sido deshabilitada.";
                        break;
                    default:
                        friendlyMessage = `Error de Firebase. Causa: ${error.code}`;
                        break;
                }
            } else if (error.message) {
                friendlyMessage = `Error: ${error.message}`;
            }

            setErrorMessage(friendlyMessage);

        } finally {
            setLoading(false);
        }
    };


    return (
        <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
            <SafeAreaView style={[GlobalStyleSheet.container,{padding:0, backgroundColor: colors.background, flex: 1 }]}>
                <View>
                    <View style={{overflow:'hidden'}}>
                        <Image
                            style={{ height:null, aspectRatio: 2.3 / 1, width: '100%'}}
                            source={IMAGES.item4}
                        />
                        <View style={{width:'100%',height:20,backgroundColor:colors.background,borderTopRightRadius:20,borderTopLeftRadius:20,position:'absolute',bottom:0}}/>
                    </View>
                </View>
                <View style={[GlobalStyleSheet.container, { paddingHorizontal: 30, paddingTop: 20 }]}>
                    <View>
                        <Text style={{ ...FONTS.DKDisplayPatrol, fontSize: 28, color: colors.title, marginBottom: 5,textTransform:'uppercase' }}>Inicia sesión en tu cuenta</Text>
                        <Text style={{ ...FONTS.fontRegular, fontSize: 16, color: colors.text }}>¡Bienvenido de nuevo, te extrañamos!</Text>
                    </View>
                    <View style={{ marginBottom: 15, marginTop: 30 }}>
                        <Text style={{ ...FONTS.fontRegular, fontSize: 16, color: colors.textLight,marginBottom:5 }}>Correo electrónico<Text style={{ color: '#FF0000' }}>*</Text></Text>
                        <CustomInput
                            onFocus={() => setisFocused(true)}
                            onBlur={() => setisFocused(false)}
                            isFocused={isFocused}
                            onChangeText={setEmail} 
                            value={email}
                            keyboardType="email-address"
                            autoCapitalize="none"
                        />
                    </View>
                    <View>
                        <Text style={{ ...FONTS.fontRegular, fontSize: 16, color: colors.textLight,marginBottom:5 }}>Contraseña<Text style={{ color: '#FF0000' }}>*</Text></Text>
                        <CustomInput
                            onFocus={() => setisFocused2(true)}
                            onBlur={() => setisFocused2(false)}
                            isFocused={isFocused2}
                            type={'password'}
                            onChangeText={setPassword} 
                            value={password}
                            secureTextEntry={true}
                        />
                        <TouchableOpacity
                            style={{
                                position: 'absolute',
                                bottom: -25,
                                right: 0
                            }}
                            onPress={() => navigation.navigate('ForgatPassword')}
                        >
                            <Text style={{
                                ...FONTS.fontRegular,
                                fontSize: 15,
                                color: colors.text,
                            }}>
                                ¿Olvidaste la contraseña?
                            </Text>
                        </TouchableOpacity>
                    </View>
                    
                    {/* MOSTRAR EL ERROR DE INICIO DE SESIÓN */}
                    {errorMessage ? (
                        <Text style={styles.errorText}>
                            {errorMessage}
                        </Text>
                    ) : null}

                    <View style={{ marginTop: 72 }}>
                        <Button
                            title={loading ? 'Cargando...' : 'Iniciar sesión'}
                            onPress={handleSignIn} 
                            color={theme.dark ? COLORS.white :COLORS.primary}
                            text={colors.card}
                            btnRounded
                            disabled={isButtonDisabled} 
                        />
                        <View
                            style={{
                                flexDirection: 'row',
                                alignItems: 'center',
                                marginTop: 37,
                                marginBottom: 30,
                            }}
                        >
                            <View
                                style={{
                                    height: 1,
                                    flex: 1,
                                    backgroundColor: colors.title,
                                }}
                            />
                            <Text style={{
                                ...FONTS.fontRegular,
                                color: colors.title,
                                marginHorizontal: 15,
                                fontSize: 14
                            }}>O continua con</Text>
                            <View
                                style={{
                                    height: 1,
                                    flex: 1,
                                    backgroundColor: colors.title,
                                }}
                            />
                        </View>
                        <View style={{ marginBottom: 10 }}>
                            <SocialBtn
                                icon={<Image style={{ height: 20, width: 20, resizeMode: 'contain' }} source={IMAGES.google2} />}
                                text={'Ingresar con Google'}
                                textcolor
                            />
                        </View>
                        <View>
                            <SocialBtn
                                icon={<FontAwesome name='apple' size={20} color={colors.title} />}
                                text={'Ingresar con Apple'}
                                textcolor
                            />
                        </View>
                    </View>
                </View>
                <View 
                    style={[GlobalStyleSheet.container,{
                        padding:0,
                        alignItems: 'center', 
                        marginTop: 25, 
                        flexDirection: 'row', 
                        justifyContent: 'center' 
                    }]}
                >
                    <Text style={{ ...FONTS.fontRegular, fontSize: 16, color: colors.title }}>¿No lo recuerdas?</Text>
                    <TouchableOpacity
                        onPress={() => navigation.navigate('SignUp')}
                    >
                        <Text style={{
                            ...FONTS.fontRegular,
                            fontSize:16,
                            color:COLORS.primary
                        }}> Crear una cuenta</Text>
                    </TouchableOpacity>
                </View>
            </SafeAreaView>
        </ScrollView>
    )
}

const styles = StyleSheet.create({
    errorText: {
        ...FONTS.fontRegular,
        fontSize: 14,
        color: COLORS.danger || 'red',
        textAlign: 'center',
        marginTop: 15,
        marginBottom: 10,
        padding: 10,
        backgroundColor: (COLORS.danger && 'rgba(255,0,0,0.1)') || 'rgba(255,0,0,0.1)',
        borderRadius: 8,
    },
});

export default SignIn;
