import React, { useEffect, useRef } from "react";
import { Animated, Dimensions, Image, StyleSheet, View } from "react-native";
import { useNavigation } from "@react-navigation/native";

const width = Dimensions.get("window").width;

export default function Animation() {
  const navigation = useNavigation();
  const opacity = useRef(new Animated.Value(0)).current;
  const scale = useRef(new Animated.Value(0.2)).current;
  const translateX = useRef(new Animated.Value(-width)).current;
  const imgOpacity = useRef(new Animated.Value(0)).current;
  let color;

  useEffect(() => {
    const fadeAnim = Animated.timing(opacity, {
      toValue: 1,
      duration: 2000,
      useNativeDriver: true,
    });

    const scaleAnim = Animated.spring(scale, {
      toValue: 1,
      friction: 4,
      useNativeDriver: true,
    });

    const slideAnim = Animated.timing(translateX, {
      toValue: 0, 
      duration:2000,
      useNativeDriver: true,
    });

    const ImageAnim = Animated.timing(imgOpacity,{
        toValue:1,
        duration:2000,
        useNativeDriver:true,
    })

    Animated.sequence([
        Animated.parallel([fadeAnim, scaleAnim, slideAnim]),
        ImageAnim
    ]).start();

  }, []);

  color= opacity.interpolate({
    inputRange:[0,1],
    outputRange:['rgba(96, 96, 96, 0.99)','rgba(0, 0, 0, 1)']
  })

  useEffect(()=>{
    const Time = setTimeout(()=>{
          navigation.navigate('home' as never);
    },6000);
    return ()=>{
     clearTimeout(Time)
    }
  },[])
  

  return (
    <View style={styles.container}>
      <Animated.Image source={require('../../../assets/poker.png')} style={{height:80,width:80,opacity:imgOpacity}}/>
      <Animated.Text
        style={[
          styles.text,
          { opacity, transform: [{ scale }, { translateX }],color:color, },
        ]}
      >
        Swipable Card
      </Animated.Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { width:width,flex: 1, alignItems: "center", justifyContent: "center",gap:10 },
  text: { fontSize: 24, color: "black",fontWeight:700 },
});
