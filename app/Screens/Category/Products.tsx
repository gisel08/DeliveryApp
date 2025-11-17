import React, { useState, useRef, useEffect } from 'react' // Importé 'useEffect'
import { View, Text, SafeAreaView, TextInput, Image, TouchableOpacity, Platform } from 'react-native'
import { useTheme } from '@react-navigation/native'
import { COLORS, FONTS, SIZES } from '../../constants/theme';
import { IconButton } from 'react-native-paper';
import { MaterialIcons } from "@expo/vector-icons";
import { GlobalStyleSheet } from '../../constants/StyleSheet';
import { ScrollView } from 'react-native-gesture-handler';
import CardStyle1 from '../../components/Card/CardStyle1';
import CardStyle3 from '../../components/Card/CardStyle3';
import { IMAGES } from '../../constants/Images';
import { StackScreenProps } from '@react-navigation/stack';
import { RootStackParamList } from '../../Navigations/RootStackParamList';
import BottomSheet2 from '../Shortcode/BottomSheet2';
import { useDispatch } from 'react-redux';
import { addTowishList } from '../../redux/reducer/wishListReducer';
import { addToCart } from '../../redux/reducer/cartReducer';

// --- INTERFAZ DEL PRODUCTO ---
interface ProductData {
    id: string;
    image: any;
    title: string;
    price: string;
    discount: string;
    review: string;
    text?: string;
    description?: string;
    // Añadiré una clave de categoría para que el filtro sea funcional
    category: 'Ofertas Locas' | 'Compras Económicas' | 'Mejor Precio' | 'Todo'; 
}
// -----------------------------

// ⭐ DATOS DE CATEGORÍA CORREGIDOS: Con una clave 'value' para el filtrado
const sliderData = [
    { title: "Todo", value: "Todo" },
    { title: "Ofertas Locas", value: "Ofertas Locas" },
    { title: "Compras Económicas", value: "Compras Económicas" },
    { title: "Mejor Precio", value: "Mejor Precio" },
]

// ⭐ DATOS DE PRODUCTO CORREGIDOS: Se ha añadido la clave 'category'
const ALL_PRODUCTS: ProductData[] = [ // Renombramos a ALL_PRODUCTS para claridad
    {
        id:"4", image: IMAGES.item11, title: "Galletas de Chispas de Chocolate", price: "$45.99", review:"4.8", discount: "$60.00",
        description: "Deliciosas galletas de mantequilla con chispas de chocolate. Ideales para un café.",
        category: 'Ofertas Locas', // Asignación de categoría
     },
    {
        id:"5", image: IMAGES.item12, title: "Cupcake Red Velvet Especial", price: "$142.20", review:"4.8", discount: "$180.00",
        description: "Cupcake de terciopelo rojo coronado con crema de queso y chispas de colores.",
        category: 'Compras Económicas',
    },
    {
        id:"6", image: IMAGES.item13, title: "Croissant Francés de Mantequilla", price: "$35.00", review:"4.8", discount: "$45.00",
        description: "Clásico croissant francés, hojaldrado y suave. Perfecto para el desayuno.",
        category: 'Mejor Precio',
    },
    {
        id:"7", image: IMAGES.item14, title: "Tarta de Crema Vainilla", price: "$95.50", review:"4.8", discount: "$110.00",
        description: "Una pequeña tarta rellena de suave crema pastelera de vainilla.",
        category: 'Ofertas Locas',
    },
    {
        id:"8", image: IMAGES.item16, title: "Panecillo de Queso y Romero", price: "$40.00", review:"4.8", discount: "$50.00",
        description: "Panecillo salado con queso parmesano y un toque aromático de romero fresco.",
        category: 'Compras Económicas',
    },
    {
        id:"9", image: IMAGES.item15, title: "Mini Dona Glaseada", price: "$25.00", review:"4.8", discount: "$30.00",
        description: "Dona pequeña, suave y esponjosa, cubierta con un glaseado de azúcar simple.",
        category: 'Mejor Precio',
    },
]

// Usaremos ALL_PRODUCTS para ambas vistas, gridData ya no es necesario como lista separada
// Si necesitas el campo `text: "GRATIS"`, añádelo en la función de mapeo al renderizar.
// const gridData: ProductData[] = ALL_PRODUCTS.map(item => ({...item, text: "GRATIS"}));

type ProductsScreenProps = StackScreenProps<RootStackParamList, 'Products'>;

const Products = ({ navigation }: ProductsScreenProps) => {

    const theme = useTheme();
    const { colors } : {colors : any } = theme;

    // ESTADOS AÑADIDOS PARA LA FUNCIONALIDAD DEL BUSCADOR
    const [searchText, setSearchText] = useState('');
    const [filteredData, setFilteredData] = useState(ALL_PRODUCTS);
    const [selectedCategory, setSelectedCategory] = useState('Todo');

    // Estado preexistente
    const [show, setshow] = useState(true);

    const sheetRef = useRef<any>();
    const dispatch = useDispatch();

    // --- FUNCIONES PREEXISTENTES ---

    const addItemToWishList = (data: ProductData) => {
        dispatch(addTowishList(data));
    }

    const addItemToCart = (data: ProductData) => {
        dispatch(addToCart({...data, quantity: 1 }));
    }

    const navigateToProductDetails = (product: ProductData) => {
        navigation.navigate('ProductDetails', {
            product: {
                id: product.id,
                image: product.image,
                title: product.title,
                price: product.price, 
                oldPrice: product.discount, 
                review: product.review,
                description: product.description,
            }
        });
    }

    // --- FUNCIÓN DE FILTRADO UNIFICADA ---

    const applyFilters = (text: string, category: string) => {
        let currentData = ALL_PRODUCTS;

        // 1. Filtrar por CATEGORÍA
        if (category !== 'Todo') {
            currentData = currentData.filter(item => item.category === category);
        }

        // 2. Filtrar por TEXTO DE BÚSQUEDA
        if (text.trim() === '') {
            setFilteredData(currentData); // Si no hay texto, solo aplica el filtro de categoría
            return;
        }

        const lowercasedText = text.toLowerCase();
        const searchResults = currentData.filter(item => 
            // Buscar en el título o descripción del producto
            item.title.toLowerCase().includes(lowercasedText) ||
            item.description?.toLowerCase().includes(lowercasedText)
        );
        
        setFilteredData(searchResults);
    };

    // Función para manejar el cambio en el TextInput
    const handleSearch = (text: string) => {
        setSearchText(text);
        applyFilters(text, selectedCategory);
    };

    // Función para manejar la selección de categoría
    const handleCategoryFilter = (categoryValue: string) => {
        setSelectedCategory(categoryValue);
        applyFilters(searchText, categoryValue);
    };

    // Inicializar los datos filtrados al cargar el componente
    useEffect(() => {
        setFilteredData(ALL_PRODUCTS);
    }, []);

    // --- RENDERIZADO DEL COMPONENTE ---
    return (
        <SafeAreaView style={[GlobalStyleSheet.container,{padding:0, backgroundColor: colors.background, flex: 1 }]}>
            
            {/* --- Barra de Navegación y Búsqueda --- */}
            <View
                style={[{
                    // ... estilos de sombra
                }, Platform.OS === "ios" && {
                    backgroundColor: colors.card,
                }]}
            >
                <View 
                    style={{ 
                        height: 60, 
                        backgroundColor:colors.card, 
                        flexDirection: 'row', 
                        alignItems: 'center',
                        borderBottomLeftRadius:20,
                        borderBottomRightRadius:20,
                    }}
                >
                    <IconButton
                        onPress={() => navigation.goBack()}
                        icon={props => <MaterialIcons name="arrow-back-ios" {...props} />}
                        iconColor={colors.title}
                        size={20}
                    />
                    <View 
                        style={{ 
                            height: 45, 
                            marginLeft: -5, 
                            flex: 1,
                            borderRadius:SIZES.radius_sm 
                        }}
                    >
                        {/* --- TEXTINPUT CONECTADO AL BUSCADOR --- */}
                        <TextInput
                            placeholder='Buscar Productos'
                            placeholderTextColor={COLORS.placeholder}
                            style={{
                                ...FONTS.fontMedium, 
                                fontSize: 14, 
                                color: colors.title, 
                                paddingLeft: 40,
                                flex:1,
                                borderWidth:2,
                                borderColor:colors.background,
                                borderRadius:15
                            }}
                            // ✨ CLAVES DE FUNCIONALIDAD ✨
                            value={searchText}
                            onChangeText={handleSearch} // Conecta la función de búsqueda
                        />
                        {/* ... Icono de búsqueda ... */}
                        <View style={{ position: 'absolute', top: 12, left: 10 }}>
                            <Image
                                style={{ height: 20, width: 20, resizeMode: 'contain', tintColor:COLORS.primary }}
                                source={IMAGES.search}
                            />
                        </View>
                    </View>
                    {/* ... Botones de vista y carrito ... */}
                    <TouchableOpacity
                        style={{ padding: 10, marginLeft: 10 }}
                        onPress={() => {
                            setshow(!show)
                        }}
                    >
                        <Image
                            style={{ height: 22, width: 22, resizeMode: 'contain' }}
                            source={
                                show
                                    ?
                                    IMAGES.list
                                    :
                                    IMAGES.grid
                            }
                        />
                    </TouchableOpacity>
                    <TouchableOpacity
                        activeOpacity={0.5}
                        style={{ padding: 10, marginRight: 10 }}
                        onPress={() => navigation.navigate('MyCart')}
                    >
                        <Image 
                            style={{
                                height: 20,
                                width: 20,
                                resizeMode: 'contain',
                                tintColor:COLORS.primary
                            }} 
                            source={IMAGES.shopping} 
                        />
                    </TouchableOpacity>
                </View>
            </View>

            <View style={[GlobalStyleSheet.container, { paddingTop: 10,flex:1}]}>
                
                {/* --- Filtros de Categoría (Ahora funcional) --- */}
                <View style={{ marginHorizontal: -15,paddingBottom:10}}>
                    <ScrollView
                        horizontal
                        showsHorizontalScrollIndicator={false}
                        contentContainerStyle={{ paddingHorizontal: 15}}
                    >
                        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, justifyContent: 'center' }}>
                            {sliderData.map((data:any, index:any) => {
                                const isSelected = data.value === selectedCategory; // Determina si está seleccionado
                                return (
                                    <TouchableOpacity
                                        key={index}
                                        activeOpacity={0.8}
                                        onPress={() => handleCategoryFilter(data.value)} // Conecta el filtro
                                        style={{
                                            backgroundColor: isSelected ? COLORS.primary : colors.card, // Color si está seleccionado
                                            borderRadius:SIZES.radius_sm,
                                            height:40,
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            marginTop: 10,
                                            paddingHorizontal: 20,
                                            paddingVertical: 5
                                        }}>
                                        <Text style={{ 
                                            ...FONTS.DKDisplayPatrol, 
                                            fontSize: 16, 
                                            color: isSelected ? COLORS.card : colors.title // Color del texto
                                        }}>
                                            {data.title}
                                        </Text>
                                    </TouchableOpacity>
                                )
                            })}
                        </View>
                    </ScrollView>
                </View>

                {/* --- Lista de Productos (Cuadrícula o Lista) --- */}
                <View style={{ marginHorizontal: -15,marginTop:10,flex:1 }}>
                    <ScrollView
                        showsVerticalScrollIndicator={false}
                        contentContainerStyle={{ paddingBottom: 300,paddingHorizontal:15 }}
                    >
                        {/* Mostrar mensaje si no hay resultados */}
                        {filteredData.length === 0 && (
                            <Text style={{ ...FONTS.fontMedium, fontSize: 16, color: colors.title, textAlign: 'center', marginTop: 50 }}>
                                No se encontraron productos con esos filtros.
                            </Text>
                        )}
                        
                        {/* Vista de Cuadrícula (CardStyle1) */}
                        {show ?
                            <View style={[GlobalStyleSheet.row]}>
                                {/* ✨ USAR filteredData ✨ */}
                                {filteredData.map((data:ProductData, index:any) => {
                                    return (
                                        <View key={index} style={[GlobalStyleSheet.col50, { marginBottom: 20 }]}>
                                            <CardStyle1
                                                id={data.id}
                                                key={index}
                                                image={data.image}
                                                title={data.title}
                                                price={data.price}
                                                discount={data.discount}
                                                review={data.review}
                                                closebtn
                                                onPress1={() => addItemToWishList(data)}
                                                onPress2={() =>{addItemToCart(data) ; navigation.navigate('MyCart')}}
                                                onPress={() => navigateToProductDetails(data)}
                                            />
                                        </View>
                                    )
                                })}
                            </View>
                            :
                            /* Vista de Lista (CardStyle3) */
                            <View style={{ marginTop: -10 }}>
                                {/* ✨ USAR filteredData ✨ */}
                                {filteredData.map((data:ProductData, index:any) => {
                                    return (
                                        <CardStyle3
                                            id={data.id}
                                            key={index}
                                            title={data.title}
                                            price={data.price}
                                            image={data.image}
                                            grid
                                            discount={data.discount}
                                            review={data.review}
                                            text={"GRATIS"} // Asumo que quieres este texto en la vista de lista
                                            onPress={() =>{addItemToCart(data) ; navigation.navigate('MyCart')}}
                                            onPress1={() => addItemToWishList(data)}
                                            onPressCard={() => navigateToProductDetails(data)}
                                        />
                                    )
                                })}
                            </View>
                        }
                    </ScrollView>
                </View>
            </View>
            <BottomSheet2
                ref={sheetRef}
            />
        </SafeAreaView>
    )
}

export default Products;