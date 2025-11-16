import { Dimensions, Image, StyleSheet, View } from "react-native";
import { Pattern } from "../../../service/Data";
import Animated, { runOnJS, useAnimatedStyle, useSharedValue, withSpring, withTiming } from "react-native-reanimated";
import { Gesture, GestureDetector } from "react-native-gesture-handler";
import { useEffect } from "react";
import useSwipableCard ,{ SwipableCardProps }from "../../../hooks/useSwipableCard";


const WIDTH = Dimensions.get('window').width;
const TRESH_HOLD = WIDTH * .25;

export default function SwipableCard({ card, onSwipeComplete }: SwipableCardProps) {
    const { translateX, translateY, rotation, CardStyle, gesture,fade } = useSwipableCard({ card, onSwipeComplete });
    return (
        <GestureDetector gesture={gesture}>
            <Animated.View style={[styles.card, CardStyle]}>
                <Image source={card.img} style={{ height: '100%', width: '100%', objectFit: 'fill' }} />
            </Animated.View>
        </GestureDetector>
    )
}
const styles = StyleSheet.create({
    card: {
        position: "absolute",
        left: 0,
        top: 0,
        width: '100%',
        height: '100%',
        padding: 15,
        borderRadius: 24,
        justifyContent: "flex-end",
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 12 },
        shadowOpacity: 0.25,
        shadowRadius: 24,
        elevation: 12,
    }

})