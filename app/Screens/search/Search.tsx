// Archivo: Search.js

import React, { useState } from 'react'
import { View, Text, SafeAreaView, Image, TouchableOpacity, TextInput, Platform, StyleSheet } from 'react-native'
import { useTheme } from '@react-navigation/native'
import { GlobalStyleSheet } from '../../constants/StyleSheet';
import { COLORS, FONTS } from '../../constants/theme';
import { ScrollView } from 'react-native-gesture-handler';
import { IMAGES } from '../../constants/Images';
// ⭐ CORRECCIÓN: StackScreenProps debe importarse desde @react-navigation/stack
import { StackScreenProps } from '@react-navigation/stack';
import { RootStackParamList } from '../../Navigations/RootStackParamList';
import Feather from 'react-native-vector-icons/Feather';


// --- DATOS CLAVE ---
const SearchData = [
    { title: "Todo", key: "ALL" },
    { title: "Galletas", key: "GALLETAS" },
    { title: "Pasteles", key: "PASTELES" },
    { title: "Croissant", key: "CROISSANT" },
    { title: "Bagel", key: "BAGEL" },
]

const initialSearchHistoryData = [
    { title: "Reloj de Moda para Mujer", key: "MUJER" },
    { title: "Reloj de Hombre", key: "HOMBRE" },
    { title: "Reloj de Niña", key: "NINA" },
    { title: "Reloj Deportivo", key: "DEPORTIVO" },
    { title: "Reloj de Niño", key: "NINO" },
];

type SearchScreenProps = StackScreenProps<RootStackParamList, 'Search'>;

const Search = ({ navigation } : SearchScreenProps) => {

    const theme = useTheme();
    const { colors } : {colors : any } = theme;

    const [searchText, setSearchText] = useState('');
    const [activeFilter, setActiveFilter] = useState(SearchData[0]);
    const [showHistory, setShowHistory] = useState(initialSearchHistoryData); 

    // ⭐ FUNCIÓN DE BÚSQUEDA Y NAVEGACIÓN A DRAWERNAVIGATION
    const handleSearchNavigation = (term: string, filterKey: string) => {
        navigation.navigate('DrawerNavigation', {
            screen: 'BottomNavigation',
            params: {
                screen: 'Home',
                params: { 
                    category: filterKey, 
                    searchTerm: term.trim() 
                }
            }
        });
    };

    const handleFilterPress = (data: typeof SearchData[0]) => {
        setActiveFilter(data);
        handleSearchNavigation("", data.key); 
    };

    const removeItem = () => {
        setShowHistory([]);
    };

    const removeItem2 = (indexToRemove: number) => {
        setShowHistory(prevItems => prevItems.filter((item, index) => index !== indexToRemove));
    };


    return (
        <SafeAreaView style={{ backgroundColor: colors.background, flex: 1 }}>
            <View style={[GlobalStyleSheet.container, { paddingBottom: 10, }]}>
                {/* --- Barra de Búsqueda --- */}
                <View
                >
                    <View 
                        style={{ 
                            flexDirection: 'row', 
                            alignItems: 'center', 
                            gap: 10,
                            backgroundColor:colors.card,
                            marginHorizontal:-15,
                            marginTop:-15,
                            padding:15,
                            borderBottomLeftRadius:20,
                            borderBottomRightRadius:20,
                        }}
                    >
                        <TouchableOpacity
                            onPress={() => navigation.goBack()}
                            style={[
                                GlobalStyleSheet.background,
                                {
                                    height: 48,
                                    width: 48,
                                    borderRadius:10,
                                    backgroundColor:COLORS.primary,
                                }]}
                        >
                            <Image
                                style={{ height: 18, width: 18, resizeMode: 'contain', tintColor:COLORS.white  }}
                                source={IMAGES.arrowleft}
                            />
                        </TouchableOpacity>
                        <View 
                            style={{ 
                                height: 48, 
                                flex: 1, 
                                borderWidth:2,
                                borderColor:'#F3EAE5',
                                borderRadius:10 
                            }}
                        >
                            <TextInput
                                style={{ ...FONTS.fontRegular, fontSize: 16, color: colors.text, paddingLeft: 20,flex:1 }}
                                placeholder='Busca los mejores artículos para ti'
                                placeholderTextColor={COLORS.text}
                                value={searchText}
                                onChangeText={(text) => setSearchText(text)}
                                onSubmitEditing={() => handleSearchNavigation(searchText, activeFilter.key)}
                            />
                        </View>
                    </View>
                </View>
                
                {/* --- Filtros de Categoría --- */}
                <View style={{marginHorizontal:-15,marginTop:10}}> 
                    <ScrollView
                        horizontal
                        showsHorizontalScrollIndicator={false}
                        contentContainerStyle={{ paddingRight: 20 ,paddingHorizontal:15}}
                    >
                        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, marginRight: 10 }}>
                            {SearchData.map((data:any, index:any) => {
                                return (
                                    <TouchableOpacity
                                        key={index}
                                        onPress={() => handleFilterPress(data)} 
                                        activeOpacity={0.7}
                                        style={[{
                                            backgroundColor:colors.card,
                                            borderRadius:25,
                                            height: 40,
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            marginTop: 10,
                                            paddingHorizontal: 25,
                                            paddingVertical: 5
                                        },activeFilter.key === data.key && {
                                            backgroundColor:COLORS.primary,
                                        }]}>
                                        <Text style={[{ ...FONTS.DKDisplayPatrol, fontSize: 16, color:colors.title,lineHeight:18 },activeFilter.key === data.key &&{color:COLORS.white}]}>{data.title}</Text>
                                    </TouchableOpacity>
                                )
                            })}
                        </View>
                    </ScrollView>
                </View>

                {/* --- Historial de Búsqueda --- */}
                {showHistory.length > 0 &&
                    <View style={{ marginTop: 15 }}>
                            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                                <Text style={{ ...FONTS.DKDisplayPatrol, fontSize: 20, color: colors.title}}>HISTORIAL DE BÚSQUEDA</Text>
                                <TouchableOpacity
                                    activeOpacity={0.5}
                                    onPress={removeItem}
                                >
                                    <Text style={{ ...FONTS.fontRegular, fontSize: 14, color:COLORS.primary }}>Borrar Todo</Text>
                                </TouchableOpacity>
                            </View>

                        <View style={{ marginTop: 10 }}>
                            {showHistory.map((data:any, index:any) => {
                                return (
                                    <TouchableOpacity
                                        onPress={() => handleSearchNavigation(data.title, 'ALL')} 
                                        key={index} 
                                        style={{ 
                                            flexDirection: 'row', 
                                            alignItems: 'center', 
                                            justifyContent: 'space-between', 
                                            paddingVertical: 5 
                                        }}
                                    >
                                        <Text style={{ ...FONTS.fontRegular, fontSize: 16, color: colors.title }}>{data.title}</Text>
                                        <TouchableOpacity
                                            activeOpacity={0.5}
                                            onPress={() => removeItem2(index)}
                                        >
                                            <Feather name="x" size={20} color={colors.title} style={{ opacity: 0.5 }} />
                                        </TouchableOpacity>
                                    </TouchableOpacity>
                                )
                            })}
                        </View>
                    </View>
                }
            </View>
        </SafeAreaView>
    )
}

export default Search;