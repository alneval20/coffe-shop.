import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Dimensions, Text, View } from "react-native";
import { StyleSheet } from 'react-native';
import HomeScreen from "../screens/HomeScreen";
import FavScreen from "../screens/FavScreen";
import ProductScreen from "../screens/ProductScreen";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import Entypo from '@expo/vector-icons/Entypo';
import { themeColors } from "../theme";
import DetailScreen from "../screens/DetailScreen";
import CartScreen from "../screens/CartScreen";
import { Provider } from 'react-redux';
import { store } from "../store";

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

const {width :SCREEN_WIDTH ,height :SCREEN_HEIGHT} = Dimensions.get("window");

const TAB_BAR_HEIGHT = Math.round(SCREEN_HEIGHT * 0.065);
const TAB_BAR_RADIUS = Math.round(TAB_BAR_HEIGHT / 2)
type EntypoName = React.ComponentProps<typeof Entypo>["name"]

function HomeTabs(){
    const insets = useSafeAreaInsets()
    return(
        <SafeAreaView style={styles.Safeare}>
            <Tab.Navigator screenOptions={({route}) =>({
                headerShown:false,
                tabBarShowLabel:false,

                tabBarStyle:[
                        styles.tabBar,
                        {
                            bottom:insets.bottom + 2
                        }
                ],
                tabBarItemStyle:styles.tabBarItem,
                tabBarIcon:({focused})=>renderTabIcon(route.name, focused)  
            })}>

             <Tab.Screen name="home" component={HomeScreen} />
             <Tab.Screen name="fav" component={FavScreen}/>
             <Tab.Screen name="Cart" component={CartScreen} />
             
             
    </Tab.Navigator>
        </SafeAreaView>
    )
}

const renderTabIcon = (routeName:string, focused:boolean) => {
    let iconName:EntypoName = "home"
    if(routeName === 'home'){
        iconName='home';
    }else if(routeName === 'fav'){
        iconName= 'heart';
    }else if(routeName === 'cart'){
        iconName= 'shopping-cart';
    }

    const containerClass = `
        w-12
        h-12
        rounded-full
        items-center
        justify-center
        ${focused ? 'bg-gray-200' : ''}
    `
    return(
        <View className={containerClass.trim()}>
            <Entypo name={iconName} size={24} color={focused ? themeColors.bgPrimary :'#fff' } />
        </View>
    )
}

export default function App() {
  return (
    <Provider store={store}>
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Home" component={HomeTabs} 
        options={{headerShown:false}} />
        <Stack.Screen name="detail" component={DetailScreen}
        options={{headerShown:false}}/>
      </Stack.Navigator>
    </NavigationContainer>
    </Provider>
  );
}

const styles = StyleSheet.create({
  Safeare: {
    flex:1,
    backgroundColor: 'transparent'
  },
  tabBar: {
    position: "absolute",
    backgroundColor: themeColors.bgPrimary,
    marginRight: SCREEN_WIDTH * 0.05,
    marginLeft: SCREEN_WIDTH * 0.05,
    height: TAB_BAR_HEIGHT,
    width: SCREEN_WIDTH * 0.9,
    borderRadius: TAB_BAR_RADIUS,
    shadowColor: "#000",
    shadowOffset: {width:0, height:5},
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 5

  },
  tabBarItem: {
    marginTop: 8
  }
});

