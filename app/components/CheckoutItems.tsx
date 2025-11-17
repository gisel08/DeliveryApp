// /components/CheckoutItems.js

import React, { useState, useEffect } from 'react';
import { useTheme } from '@react-navigation/native';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import Feather from 'react-native-vector-icons/Feather';
import { COLORS, FONTS, SIZES } from '../constants/theme';

// --- Definición de propiedades ---
interface CheckoutItemsProps {
    /** Cantidad inicial del ítem, debe venir del componente padre (MyCart/ProductDetails). */
    initialQuantity: number; 
    /** Función para notificar al padre sobre el cambio de cantidad. */
    onQuantityChange: (quantity: number) => void;
}

const CheckoutItems: React.FC<CheckoutItemsProps> = ({ initialQuantity, onQuantityChange }) => {

    const theme = useTheme();
    const { colors } : {colors : any } = theme;

    // 1. Inicializa el estado con la prop recibida, asegurando que sea al menos 1
    const [itemQuantity, setItemQuantity] = useState(initialQuantity > 0 ? initialQuantity : 1);

    // 2. Sincroniza el estado local si la prop 'initialQuantity' cambia (importante para Redux)
    useEffect(() => {
        setItemQuantity(initialQuantity > 0 ? initialQuantity : 1);
    }, [initialQuantity]);

    const handleDecrement = () => {
        // ⭐ CAMBIO CLAVE: Permite que baje a 0 para que el padre (MyCart) le notifique a Redux que debe eliminarse.
        // Si estaba en 1, newCount será 0.
        const newCount = itemQuantity - 1;
        
        // El componente local no permite valores negativos para la UX, el resto lo hace Redux.
        if (newCount >= 0) {
            setItemQuantity(newCount);
            // Notifica el cambio al componente padre (MyCart.js)
            onQuantityChange(newCount);
        }
    };

    const handleIncrement = () => {
        const newCount = itemQuantity + 1;
        setItemQuantity(newCount);
        // Notifica el cambio al componente padre
        onQuantityChange(newCount);
    };

    return (
        <View
            style={{
                flexDirection: 'row',
                alignItems: 'center',
            }}
        >
            <TouchableOpacity
                onPress={handleDecrement}
                // ⭐ Deshabilita visualmente el botón si ya está en 1 (opcional, pero mejora la UX)
                // Se ha cambiado la opacidad para indicar que no se puede bajar más
                style={[
                    {
                        height: 30,
                        width: 30,
                        backgroundColor:colors.card,
                        alignItems: 'center',
                        justifyContent: 'center',
                        borderRadius:SIZES.radius
                    },
                    itemQuantity === 1 && { opacity: 0.5 } // Baja la opacidad si es 1
                ]}
                // Si está en 1, el botón sigue funcionando pero enviará 0 a Redux, lo cual lo elimina.
            >
                <Feather size={14} color={colors.title} name='minus' />
            </TouchableOpacity>
            
            <Text style={{ ...FONTS.fontMedium, fontSize: 16, color: colors.title, width: 45, textAlign: 'center' }}>{itemQuantity}</Text>
            
            <TouchableOpacity
                onPress={handleIncrement}
                style={{
                    height: 30,
                    width: 30,
                    backgroundColor:colors.card,
                    alignItems: 'center',
                    justifyContent: 'center',
                    borderRadius:SIZES.radius
                }}
            >
                <Feather size={14} color={colors.title} name='plus' />
            </TouchableOpacity>
        </View>
    )
}

export default CheckoutItems;