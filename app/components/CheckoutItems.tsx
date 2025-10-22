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
        if (itemQuantity > 1) {
            const newCount = itemQuantity - 1;
            setItemQuantity(newCount);
            // Notifica el cambio al componente padre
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
                style={{
                    height: 30,
                    width: 30,
                    backgroundColor:colors.card,
                    alignItems: 'center',
                    justifyContent: 'center',
                    borderRadius:SIZES.radius
                }}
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