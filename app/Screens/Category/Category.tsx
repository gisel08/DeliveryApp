
import { useTheme } from '@react-navigation/native';
import React from 'react';
import { View, Text, TouchableOpacity, Image, SafeAreaView, Platform } from 'react-native';
import Header from '../../layout/Header';
import { GlobalStyleSheet } from '../../constants/StyleSheet';
import { COLORS, FONTS, SIZES } from '../../constants/theme';
import { ScrollView } from 'react-native-gesture-handler';
import { IMAGES } from '../../constants/Images';
import { StackScreenProps } from '@react-navigation/stack';
import { RootStackParamList } from '../../Navigations/RootStackParamList';

// --- DATOS CLAVE ---

// ⭐ CORRECCIÓN DE DUPLICADOS y TRADUCCIÓN DE TÍTULOS VISIBLES (selectionData)
const selectionData = [
    { image: IMAGES.product5, title: "Cupcake", categoryKey: "CUPCAKE" },
    { image: IMAGES.product6, title: "Galletas", categoryKey: "GALLETAS" }, // Traducido
    { image: IMAGES.product7, title: "Croissant", categoryKey: "CROISSANT" },
    { image: IMAGES.item14, title: "Pasteles", categoryKey: "PASTELES" }, // Añadido/Corregido
    { image: IMAGES.item16, title: "Bagel", categoryKey: "BAGEL" }, // Añadido/Corregido
    { image: IMAGES.item15, title: "Donas", categoryKey: "DONAS" }, // Añadido/Corregido
]

// ⭐ TRADUCCIÓN DE TÍTULOS VISIBLES (CategoryData)
const CategoryData = [
    { image: IMAGES.item20, title: "Cupcake", color:'#FFA048', categoryKey: "CUPCAKE" },
    { image: IMAGES.item21, title: "Galletas", color:'#50B0BF', categoryKey: "GALLETAS" }, // Traducido
    { image: IMAGES.item22, title: "Croissant", color:'#FEC936', categoryKey: "CROISSANT" },
    { image: IMAGES.item23, title: "Macarons", color:'#E592E7', categoryKey: "MACARONS" }, 
]

type CategoryScreenProps = StackScreenProps<RootStackParamList, 'Category'>;

const Category = ({ navigation } : CategoryScreenProps) => {

    const theme = useTheme();
    const { colors } : {colors : any } = theme;
    
    // Función de navegación a DrawerNavigation con filtro (se mantiene en inglés, ya que es lógica interna)
    const navigateToHomeWithFilter = (categoryKey: string) => {
        navigation.navigate('DrawerNavigation', {
            screen: 'BottomNavigation',
            params: {
                screen: 'Home',
                params: { category: categoryKey }
            }
        });
    };

    return (
        <SafeAreaView style={{ backgroundColor: colors.background, flex: 1 }}>
            <Header
                // ⭐ TRADUCIDO: Título del encabezado
                title={"CATEGORÍA"} 
                rightIcon2={'search'}
                titleLeft
                paddingLeft
            />
            <ScrollView
                showsVerticalScrollIndicator={false}
            >
                <View style={[GlobalStyleSheet.container,{paddingTop:20}]}>
                    {/* ⭐ TRADUCIDO: Texto principal */}
                    <Text style={{ ...FONTS.DKDisplayPatrol, fontSize:24, color: colors.title }}>LA MEJOR FORMA DE COMPRAR LOS{"\n"}PRODUCTOS QUE AMAS</Text>
                    
                    <View style={{ marginHorizontal: -15 }}>
                        <ScrollView
                            horizontal
                            showsHorizontalScrollIndicator={false}
                            contentContainerStyle={{ paddingHorizontal: 15,paddingTop:10 }}
                        >
                            <View style={{ marginTop: 16, flexDirection: 'row', alignItems: 'center', gap: 20, justifyContent: 'center' }}>
                                {selectionData.map((data:any, index:any) => {
                                    return (
                                        <TouchableOpacity
                                            activeOpacity={0.8}
                                            key={index}
                                            style={{ alignItems: 'center' }}
                                            onPress={() => navigateToHomeWithFilter(data.categoryKey)}
                                        >
                                            <Image
                                                style={{ height:120, width:120, resizeMode: 'contain', borderRadius:30,marginBottom:15 }}
                                                source={data.image}
                                            />
                                             {/* Se mantiene data.title (traducido en el array) */}
                                             <Text style={{ ...FONTS.fontSemiBold, fontSize: 14, color:colors.title,lineHeight:17,textTransform:'uppercase' }}>{data.title}</Text>
                                        </TouchableOpacity>
                                    )
                                })}
                            </View>
                        </ScrollView>
                    </View>
                    
                    <View style={{ paddingTop:20 }}>
                        {/* ⭐ TRADUCIDO: Título de la sección inferior */}
                        <Text style={{ ...FONTS.DKDisplayPatrol, fontSize:24, color: colors.title,textTransform:'uppercase' }}>Sorprende a tu Ser Querido</Text>
                    </View>
                    
                    <View style={[GlobalStyleSheet.row,{marginTop:20}]}>
                        {CategoryData.map((data:any, index:any) => {
                            return (
                                <TouchableOpacity
                                    activeOpacity={0.7}
                                    onPress={() => navigateToHomeWithFilter(data.categoryKey)} 
                                    key={index} 
                                    style={[GlobalStyleSheet.col50, { marginBottom: 20,alignItems:'center' }]}
                                >
                                    <Image
                                        style={{ height:260, width:'100%',resizeMode:'contain',borderRadius:20}}
                                        source={data.image}
                                    />
                                    <View 
                                        style={{
                                            backgroundColor:data.color,
                                            height:40, 
                                            width:145, 
                                            alignItems: 'center', 
                                            justifyContent: 'center',
                                            position:'absolute',
                                            bottom:20,
                                            borderRadius:10
                                        }}
                                    >
                                        {/* Se mantiene data.title (traducido en el array) */}
                                        <Text style={{ ...FONTS.DKDisplayPatrol, fontSize: 16, color: COLORS.white,lineHeight:20 }}>{data.title}</Text>
                                    </View>
                                </TouchableOpacity>
                            )
                        })}
                    </View>
                </View>
            </ScrollView>
        </SafeAreaView>
    )
}

export default Category;