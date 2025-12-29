import { Dimensions, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { LinearGradient } from 'expo-linear-gradient';
import { themeColors } from '../theme';
import Entypo from '@expo/vector-icons/Entypo';
import { useNavigation } from '@react-navigation/native'


export default function CofeeCardItem({item} ) {
    const {height: Screen_H, width: Screen_W} = Dimensions.get("window")

    const CARD_WIDTH = Screen_W * 0.7;
    const CARD_HEIGT = Screen_H * 0.5;

    const navigation = useNavigation();
  return (
    <View style={{width:CARD_WIDTH, height:CARD_HEIGT}} className="items-center relative overflow-visible">
       <LinearGradient
        colors={[themeColors.bgPrimary, themeColors.bgSecondary]}
        start={{x:1, y:1}}
        end={{x:0, y:0}}
        style={{
            position:"absolute",
            bottom:0,
            width: CARD_WIDTH,
            height: CARD_HEIGT - (CARD_WIDTH * 0.5)/2,
            borderRadius: 40
        }}
      />

      <Image 
      source={item.image}
      className="absolute shadow-2xl"
      resizeMode='cover'
      style={{
        width: CARD_WIDTH * 0.8,
        height: CARD_HEIGT * 0.5,
        top: CARD_HEIGT * 0.02
      }}
      />
      <View className="absolute w-full bottom-2  p-4 space-y-2">
        <Text className="text-3xl text-white font-semibold z-10">
            {item.name}
        </Text>
         <View className="bg-white/20 rounded-full mt-4 px-2 py-1 w-14 items-center">
            <Text className="text-sm font-semibold text-white">
                {item.stars}
            </Text>
         </View>
         <Text className="text-base mt-2 opacity-70 text-white">
            Volume {item.volume}
         </Text>
         <View className="flex-row justify-between items-center mt-2">
            <Text className="text-white text-lg font-semibold">
                ${item.price}
            </Text>

            <TouchableOpacity onPress={() => navigation.navigate('detail', {...item})} className="w-14 h-14 rounded-full items-center justify-center">
                <Entypo name="circle-with-plus" size={47} color="white" />
            </TouchableOpacity>
         </View>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({})