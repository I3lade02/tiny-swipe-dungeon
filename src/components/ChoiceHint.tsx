import { Text, View } from "react-native";
import type { SwipeDirection } from "../types/game";

type ChoiceHintProps = {
    direction: SwipeDirection;
    label: string;
};

const directionLabels: Record<SwipeDirection, string> = {
    left: "←",
    right: "→",
    up: "↑",
    down: "↓",
};

export function ChoiceHint({ direction, label }: ChoiceHintProps) {
    return (
        <View className="rounded-full border border-amber-400/30 bg-stone-950/70 px-3 py-2">
            <Text className="text-xs font-bold uppercase text-amber-200">
                {directionLabels[direction]} {label}
            </Text>
        </View>
    );
}