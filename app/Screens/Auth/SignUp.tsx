import React, { useState } from 'react';
import { useTheme } from '@react-navigation/native';
import { View, Text, Image, TouchableOpacity, SafeAreaView, Platform, StyleSheet, Alert } from 'react-native'; // Importamos Alert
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
import { createUserWithEmailAndPassword } from 'firebase/auth';
// ⭐ IMPORTACIÓN RECOMENDADA (Ajusta la ruta si es necesario: '../../..' o '../..')
import { auth, db } from '../../firebaseConfig'; // Asumo 3 niveles de subida para evitar el error de ruta
import { doc, setDoc } from 'firebase/firestore';


type SignUpScreenProps = StackScreenProps<RootStackParamList, 'SignUp'>;

// --- FUNCIÓN DE VALIDACIÓN DE CONTRASEÑA ---
const isValidPassword = (password: string): string | null => {
    // 1. Longitud: 8 caracteres 
    if (password.length !== 8) {
        return "La contraseña debe tener exactamente 8 caracteres.";
    }
    // 2. Letras mayúsculas y minúsculas
    if (!(/[a-z]/.test(password) && /[A-Z]/.test(password))) {
        return "La contraseña debe contener letras mayúsculas y minúsculas.";
    }
    // 3. Contiene números
    if (!/\d/.test(password)) {
        return "La contraseña debe contener al menos un número.";
    }
    // 4. Contiene signos especiales (usamos una lista común de símbolos)
    const specialChars = /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]+/;
    if (!specialChars.test(password)) {
        return "La contraseña debe contener al menos un signo especial (ej: !@#$).";
    }

    // Si pasa todas las validaciones
    return null; 
}

const SignUp = ({ navigation } : SignUpScreenProps) => {

    const theme = useTheme();
    const { colors } : {colors : any } = theme;
    
    // --- ESTADOS DE LA APLICACIÓN ---
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [errorMessage, setErrorMessage] = useState("");
    const [loading, setLoading] = useState(false);

    // Estados de enfoque
    const [isFocused , setisFocused] = useState(false); // Name
    const [isFocused2 , setisFocused2] = useState(false); // Email
    const [isFocused3 , setisFocused3] = useState(false); // Password

    
    // --- FUNCIÓN DE REGISTRO CON MANEJO DE ERRORES MEJORADO ---
    const handleSignUp = async () => {
        setLoading(true);
        setErrorMessage(""); 
        
        const trimmedName = name.trim();
        const trimmedEmail = email.trim();
        const trimmedPassword = password.trim();

        if (!trimmedName || !trimmedEmail || !trimmedPassword) {
            setErrorMessage("Por favor, completa todos los campos (Nombre, Email, Contraseña).");
            setLoading(false);
            return;
        }

        const passwordError = isValidPassword(trimmedPassword);
        if (passwordError) {
            setErrorMessage(passwordError);
            setLoading(false);
            return;
        }

        try {
            if (!auth || !db) {
                // Esto ayuda a diagnosticar si el problema es la inicialización
                throw new Error("El servicio de Firebase (Auth o DB) no está inicializado.");
            }

            // 1. CREAR USUARIO EN FIREBASE AUTH
            const userCredential = await createUserWithEmailAndPassword(auth, trimmedEmail, trimmedPassword);
            const user = userCredential.user;
            
            // ⭐ VALIDACIÓN CRÍTICA
            if (!user || !user.uid) {
                console.error("DEBUG: Usuario no creado o UID faltante después de la autenticación.");
                Alert.alert("Error Crítico", "No se pudo obtener la información del usuario después del registro.");
                setLoading(false);
                return;
            }

            console.log(`DEBUG: Usuario creado en Auth con UID: ${user.uid}. Guardando en Firestore...`);

            // 2. GUARDAR DATOS ADICIONALES EN FIRESTORE
            const userDocRef = doc(db, 'users', user.uid);
            await setDoc(userDocRef, {
                name: trimmedName,
                email: trimmedEmail,
                createdAt: new Date().toISOString(),
                // Agregamos el UID para referencia futura, aunque ya es el ID del documento
                uid: user.uid, 
            });

            console.log("DEBUG: Datos guardados exitosamente en Firestore.");
            
            // Éxito: notifica al usuario y navega
            Alert.alert("Registro Exitoso", `¡Bienvenido, ${trimmedName}! Por favor, inicia sesión.`);
            navigation.navigate('SignIn');

        } catch (error: any) {
            
            console.log("DEBUG: Error de registro:", error);
            let friendlyMessage = "Ocurrió un error inesperado al registrarte.";
            
            if (error.code) {
                switch (error.code) {
                    case 'auth/email-already-in-use':
                        friendlyMessage = "El correo electrónico ya está registrado. Intenta iniciar sesión.";
                        break;
                    case 'auth/weak-password':
                        friendlyMessage = "Contraseña muy débil. Debe tener al menos 6 caracteres.";
                        break;
                    case 'auth/invalid-email':
                        friendlyMessage = "El formato del correo electrónico no es válido.";
                        break;
                    case 'auth/operation-not-allowed':
                        friendlyMessage = "La autenticación por Email/Password no está habilitada en la Consola de Firebase.";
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
                    <View>
                        <Image
                            style={{ height: null, aspectRatio: 2.3 / 1, width: '100%', }}
                            source={IMAGES.item5}
                        />
                        <View style={{width:'100%',height:20,backgroundColor:colors.background,borderTopRightRadius:20,borderTopLeftRadius:20,position:'absolute',bottom:0}}/>
                    </View>
                    <TouchableOpacity
                        style={{
                            position: 'absolute',
                            top: 15,
                            left: 15
                        }}
                        onPress={() => navigation.goBack()}
                    >
                        <View style={GlobalStyleSheet.background}>
                            <Image
                                style={{ height: 18, width: 18, resizeMode: 'contain', tintColor: COLORS.white }}
                                source={IMAGES.arrowleft}
                            />
                        </View>
                    </TouchableOpacity>
                </View>
                <View style={[GlobalStyleSheet.container, { paddingHorizontal: 30, paddingTop: 20 }]}>
                    <View>
                        <Text style={{ ...FONTS.DKDisplayPatrol, fontSize: 28, color: colors.title, marginBottom: 5,textTransform:'uppercase' }}>Create your account</Text>
                        <Text style={{ ...FONTS.fontRegular, fontSize: 16, color: colors.text }}>Welcome back! Please enter your details</Text>
                    </View>

                    {/* CAMPO: NAME */}
                    <View style={{ marginBottom: 15, marginTop: 30 }}>
                        <Text style={{ ...FONTS.fontRegular, fontSize: 16, color: colors.textLight,marginBottom:5  }}>Name<Text style={{ color: '#FF0000' }}>*</Text></Text>
                        <CustomInput
                            onFocus={() => setisFocused(true)}
                            onBlur={() => setisFocused(false)}
                            isFocused={isFocused}
                            onChangeText={setName} 
                            value={name}
                        />
                    </View>
                    
                    {/* CAMPO: EMAIL */}
                    <View style={{ marginBottom: 15 }}>
                        <Text style={{  ...FONTS.fontRegular, fontSize: 16, color: colors.textLight,marginBottom:5  }}>Email Address<Text style={{ color: '#FF0000' }}>*</Text></Text>
                        <CustomInput
                            onFocus={() => setisFocused2(true)}
                            onBlur={() => setisFocused2(false)}
                            isFocused={isFocused2}
                            onChangeText={setEmail}
                            value={email}
                            keyboardType="email-address"
                            autoCapitalize="none"
                        />
                    </View>

                    {/* CAMPO: PASSWORD */}
                    <View>
                        <Text style={{  ...FONTS.fontRegular, fontSize: 16, color: colors.textLight,marginBottom:5  }}>
                            Contraseña<Text style={{ color: '#FF0000' }}>*</Text>
                            <Text style={{ fontSize: 12, color: colors.text, opacity: 0.6 }}> (8 caracteres, Mayús/Minús, Núm, Símbolo)</Text>
                        </Text>
                        <CustomInput
                            onFocus={() => setisFocused3(true)}
                            onBlur={() => setisFocused3(false)}
                            isFocused={isFocused3}
                            type={'password'}
                            onChangeText={setPassword}
                            value={password}
                            secureTextEntry={true}
                            maxLength={8} // Limita la entrada a 8 caracteres
                        />
                    </View>

                    {/* MOSTRAR EL ERROR DE REGISTRO */}
                    {errorMessage ? (
                        <Text style={styles.errorText}>
                            {errorMessage}
                        </Text>
                    ) : null}

                    <View style={{ marginTop: 32 }}>
                        <Button
                          title={loading ? 'Cargando...' : 'Sign Up'} 
                          onPress={handleSignUp} 
                          color={theme.dark ? COLORS.white :COLORS.primary}
                          text={colors.card}
                          btnRounded
                          disabled={loading}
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
                                marginHorizontal: 14,
                                fontSize: 13
                            }}>Or continue with</Text>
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
                                text={'Sign in with google'}
                                textcolor
                            />
                        </View>
                        <View>
                            <SocialBtn
                                icon={<FontAwesome name='apple' size={20} color={colors.title} />}
                                text={'Sign in with apple'}
                                textcolor
                            />
                        </View>
                    </View>
                </View>
                <View 
                    style={[GlobalStyleSheet.container,{
                        padding:0, 
                        alignItems: 'center', 
                        marginTop: 10, 
                        flexDirection: 'row', 
                        justifyContent: 'center',
                        marginBottom:10 
                    }]}
                >
                    <Text style={{ ...FONTS.fontRegular, fontSize: 16, color: colors.title }}>Already have and account? </Text>
                    <TouchableOpacity
                        onPress={() => navigation.navigate('SignIn')}
                    >
                        <Text style={{
                            ...FONTS.fontRegular,
                            fontSize:16,
                            color:COLORS.primary
                        }}>Sign In</Text>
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

export default SignUp;
