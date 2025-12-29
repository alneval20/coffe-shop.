import { Dimensions, Image, Text, TouchableOpacity, View } from "react-native";
import React, { useState } from "react";
import { useNavigation } from "@react-navigation/native";
import { StatusBar } from "expo-status-bar";
import { SafeAreaView } from "react-native-safe-area-context";
import Entypo from "@expo/vector-icons/Entypo";
import { themeColors } from "../theme";
import { addItem, decreaseQty, increaseQty } from "../store/CartSlice";
import { AntDesign, Feather } from '@expo/vector-icons'
import { useDispatch, useSelector } from "react-redux";

const windowWidth = Dimensions.get("window").width;
const BG_IMAGE_HEIGHT = windowWidth * 0.75;
const ITEM_CONTAINER_SIZE = windowWidth * 0.65
const ITEM_IMAGE_SIZE = ITEM_CONTAINER_SIZE 


export default function DetailScreen(props) {
  const item = props.route.params;
  const [size, setSize] = useState("small");
  const navigation = useNavigation();

  const dispatch = useDispatch();

  

    const cartItem = useSelector(state=>state.cart.items.find(i=>i.id === item.id))
    const qty = cartItem?.qty ?? 1 

  return (
    <View className="flex-1 bg-white">
      <StatusBar hidden />

      {/* Background Image */}
      <Image
        source={require("../../assets/bg2.png")}
        className="absolute w-full "
        style={{
          height: BG_IMAGE_HEIGHT,
          borderBottomLeftRadius: 50,
          borderBottomRightRadius: 50,
        }}
      />

      <SafeAreaView className="flex-1">
        {/* HEADER */}
        <View 
          className="mx-4  flex-row items-center justify-between"
          style={{ zIndex: 10 }}
        >
          <TouchableOpacity 
          onPress={() =>navigation.goBack()}
          className="p-2 rounded-full border border-white">
            <Entypo name="chevron-left" size={24} color="white" />
          </TouchableOpacity>

          <TouchableOpacity className="p-2 border border-white rounded-full">
            <Entypo name="heart" size={24} color="white" />
          </TouchableOpacity>
        </View>

       <View className="items-center ">
        <View style={{
            width: ITEM_CONTAINER_SIZE,
            height: ITEM_CONTAINER_SIZE,
            shadowColor: themeColors.bgSecondary,
            shadowRadius:20,
            shadowOpacity:0.4

        }}>
            <Image  style={{
                width: ITEM_IMAGE_SIZE,
                height: ITEM_IMAGE_SIZE,
                resizeMode: 'contain'
            }}
            source={item.image}
            />
        </View>
       </View>

       <View className="px-6 pt-10 pb-6"> 
        <View className="flex-row justify-between items-center">
            <View>
                <Text className="text-3xl font-semibold"
                style={{
                    color:themeColors.text
                }}
                >
                    {item.name}
                </Text>

                    <Text className="text-xl mt-1 font-semibold"
                style={{
                    color:themeColors.text
                }}
                >
                    ${item.price}
                </Text>
            </View>

            <View className="absolute right-6 bg-primary px-3 py-1 rounded-full">
                <Text
                className="text-xl font-semibold"
                style={{
                    color:themeColors.text
                }}
                >{item.stars} </Text>
            </View>
        </View>
       </View>

       <View className="flex flex-row justify-between mt-5  px-6">
                {['small', 'medium', 'large'].map((s) => (
                <TouchableOpacity key={s} onPress={() => setSize(s)} className="flex py-3 px-6 rounded-full" 
                
                style={{
                    backgroundColor: size ===s ? themeColors.bgPrimary : "#fff",
                    borderWidth: size === s ? 0 : 1,
                    borderColor: themeColors.bgPrimary
                     }}>
                    <Text className="text-center font-semibold" style={{
                        color: size === s ? "#fff" : themeColors.text
                    }}>
                        {s.charAt(0).toLocaleUpperCase() + s.slice(1)} 
                    </Text>
                </TouchableOpacity>
                ))}

       </View>
       <View className="mt-10 flex-1 px-6">
        <Text className="text-lg font-semibold">
            About
        </Text>
        <Text className="text-gray-600 text-base">
            {item.desc}
        </Text>
       </View>

       <View className="flex flex-row justify-between items-center  space-y-4">
                <View className="flex-row items-center  mt-6 gap-3 px-6">
                    <Text className="text-lg font-semibold">Volume</Text>
                    <Text>{item.volume} </Text>
                </View>
                <View className="flex-row p-1 px-4 gap-4 items-center">
                    <TouchableOpacity 
              onPress={()=>{
                if(qty > 1){
                  dispatch(decreaseQty(item.id))
                }
              }}>
                <AntDesign name="minus" size={24} color="black" />
             
              </TouchableOpacity>
              <Text className='text-base text-gray-600'>
                {qty}
              </Text>
              <TouchableOpacity
                onPress={()=>{
                  if(!cartItem){
                    dispatch(addItem({
                      id:item.id,
                      name:item.name,
                      price:item.price,
                      image:item.image
                    }))
                    dispatch(increaseQty(item.id))
                  }else{
                     dispatch(increaseQty(item.id))
                  }
                }}
              >
                   <Entypo name="plus" size={24} color="black" />
              </TouchableOpacity>
                </View>
       </View>

       <View className="px-6  mt-5 flex-row items-center justify-between">
        <TouchableOpacity className="p-4 rounded-full border border-gray-300">
            <Entypo name="shopping-bag" size={24} color={themeColors.bgPrimary} />
        </TouchableOpacity>

        <TouchableOpacity 
        onPress={()=> {
            dispatch(addItem({
                id:item.id,
                name:item.name,
                price:item.price,
                image:item.image
            }))
        }}
        className="bg-primary flex-1 ml-4 p-4 rounded-full">
            <Text className="text-center text-white text-base font-semibold">
                Buy Now
            </Text>
        </TouchableOpacity>
       </View>
      </SafeAreaView>
    </View>
  );
}

