import { runOnJS, useAnimatedStyle, useSharedValue, withSpring, withTiming } from "react-native-reanimated";
import { Pattern } from "../service/Data";
import { useEffect, useRef } from "react";
import { Gesture } from "react-native-gesture-handler";
import { Animated, Dimensions } from "react-native";

const WIDTH = Dimensions.get('window').width;
const TRESH_HOLD = WIDTH * .25;
export type SwipableCardProps = {
    card: Pattern,
    onSwipeComplete: () => void,
}
export default function useSwipableCard({ card, onSwipeComplete }: SwipableCardProps) {

    const translateX = useSharedValue(0);
    const translateY = useSharedValue(0);
    const rotation = 15;
    useEffect(() => {
        translateX.value = 0;
        translateY.value = 0;
    }, [card.id]);
    const fade = useSharedValue(1);



    const CardStyle = useAnimatedStyle(() => ({
        transform: [
            { translateX: translateX.value },
            { translateY: translateY.value },
            { rotateZ: `${(translateX.value / WIDTH) * rotation}deg` }
        ],
        opacity: fade.value,
    }))

    const gesture = Gesture.Pan()
        .onUpdate((event) => {
            translateX.value = event.translationX;
            translateY.value = event.translationY;
            if (translateX.value !== 0 || translateY.value !== 0) {
                fade.value = withTiming(0.5, { duration: 300 });
            }
        })
        .onEnd((event) => {
            const projectedX = translateX.value + event.velocityX * .2;
            const shouldDismiss = Math.abs(projectedX) > TRESH_HOLD;

            if (shouldDismiss) {
                const direction = translateX.value > 0 ? 1 : -1;
                const toX = direction * (WIDTH * 1.5);

                translateX.value = withTiming(toX, { duration: 220 }, (finished) => {
                    if (finished) {
                        runOnJS(onSwipeComplete)();
                    }
                })
                translateY.value = withTiming(
                    translateY.value + event.velocityY * 0.1,
                    {
                        duration: 220,
                    }
                );
            } else {
                translateX.value = withSpring(0, { damping: 18, stiffness: 200 });
                translateY.value = withSpring(0, { damping: 18, stiffness: 200 });
                fade.value = withTiming(1, { duration: 100 });
            }
        })

    return {
        translateX, translateY, rotation, CardStyle, gesture, fade
    }

}