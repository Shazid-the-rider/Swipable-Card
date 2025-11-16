import { useCallback, useState } from "react";
import { Dimensions, Image, StyleSheet, Text, View } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { data } from "../../../service/Data";
import SwipableCard from "../components/SwipableCard";

const WIDTH = Dimensions.get('window').width;
const HEIGHT = Dimensions.get('window').height;
const CARD_WIDTH = WIDTH*.8;
const CARD_HEIGHT= HEIGHT*.6;

export default function HomeScreen() {

    const [currentIndex, setCurrentIndex]=useState<number>(0);

    const HandleSwipComplete = useCallback(():void=>{
     
         setCurrentIndex((prev)=>(prev+1) % data.length);

      
    },[])

    const currentCard = data[currentIndex];
    const nextCard= data [(currentIndex+1) % data.length]
    
    return (
        <SafeAreaProvider style={{ flex: 1 }}>
            <SafeAreaView style={{ flex: 1 }}>
                <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                    <View style={styles.stack}>
                    <View style={[styles.card, styles.nextCard]}>
                     <Image source={nextCard.img} style={{height:'100%',width:'100%',objectFit:'fill'}}/>
                    </View>
                    <SwipableCard
                     key ={currentCard.id}
                     card={currentCard}
                     onSwipeComplete={HandleSwipComplete}
                    />
                    </View>
                    
                </View>
            </SafeAreaView>
        </SafeAreaProvider>
    )
}
const styles = StyleSheet.create({
  stack: {
    width: CARD_WIDTH,
    height: CARD_HEIGHT,
  },
    card: {
    position: "absolute",
    left:0,
    top:0,
    width: '100%',
    height:'100%',
    padding: 15,
    borderRadius: 24,
    justifyContent: "flex-end",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.25,
    shadowRadius: 24,
    elevation: 12,
  },
  nextCard: {
    transform: [{ scale: 0.8 }, { translateY: 10 }],
    opacity: 0.8,
  },
})