import { Text, View } from "react-native";
import Animated, {
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from "react-native-reanimated";
import { Gesture, GestureDetector } from "react-native-gesture-handler";
import type {
  DungeonCard as DungeonCardType,
  SwipeDirection,
} from "../types/game";
import { ChoiceHint } from "./ChoiceHint";

type DungeonCardProps = {
  card: DungeonCardType;
  onSwipe: (direction: SwipeDirection) => void;
};

const SWIPE_THRESHOLD = 90;

export function DungeonCard({ card, onSwipe }: DungeonCardProps) {
  const translateX = useSharedValue(0);
  const translateY = useSharedValue(0);

  const resetCard = () => {
    translateX.value = withSpring(0);
    translateY.value = withSpring(0);
  };

  const finishSwipe = (direction: SwipeDirection) => {
    onSwipe(direction);

    translateX.value = 0;
    translateY.value = 0;
  };

  const panGesture = Gesture.Pan()
    .onUpdate((event) => {
      translateX.value = event.translationX;
      translateY.value = event.translationY;
    })
    .onEnd((event) => {
      const absX = Math.abs(event.translationX);
      const absY = Math.abs(event.translationY);

      if (absX < SWIPE_THRESHOLD && absY < SWIPE_THRESHOLD) {
        runOnJS(resetCard)();
        return;
      }

      let direction: SwipeDirection;

      if (absX > absY) {
        direction = event.translationX > 0 ? "right" : "left";
        translateX.value = withTiming(event.translationX > 0 ? 500 : -500);
      } else {
        direction = event.translationY > 0 ? "down" : "up";
        translateY.value = withTiming(event.translationY > 0 ? 700 : -700);
      }

      runOnJS(finishSwipe)(direction);
    });

  const animatedStyle = useAnimatedStyle(() => {
    const rotation = `${translateX.value / 18}deg`;

    return {
      transform: [
        { translateX: translateX.value },
        { translateY: translateY.value },
        { rotate: rotation },
      ],
    };
  });

  return (
    <GestureDetector gesture={panGesture}>
      <Animated.View
        style={animatedStyle}
        className="w-full rounded-[32px] border border-amber-400/30 bg-stone-900 p-6 shadow-2xl"
      >
        <View className="items-center">
          <Text className="text-7xl">{card.emoji}</Text>

          <Text className="mt-5 text-center text-3xl font-black text-amber-100">
            {card.title}
          </Text>

          <Text className="mt-4 text-center text-base leading-6 text-stone-300">
            {card.description}
          </Text>
        </View>

        <View className="mt-8 flex-row flex-wrap justify-center gap-2">
          {card.choices.map((choice) => (
            <ChoiceHint
              key={`${card.id}-${choice.direction}`}
              direction={choice.direction}
              label={choice.label}
            />
          ))}
        </View>
      </Animated.View>
    </GestureDetector>
  );
}