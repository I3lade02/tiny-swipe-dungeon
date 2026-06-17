import { Text, View } from "react-native";

type StatBarProps = {
    hp: number;
    gold: number;
    floor: number;
    maxFloor: number;
};

export function StatBar({ hp, gold, floor, maxFloor }: StatBarProps) {
    return (
        <View className="w-full rounded-3xl border border-amber-500/20 bg-stone-950/80 p-4">
            <View className="flex-row justify-between">
                <Text className="text-base font-bold text-red-300">HP {hp}</Text>
                <Text className="text-base font-bold text-yellow-300">Gold {gold}</Text>
                <Text className="text-base font-bold text-emerald-300">Floor {floor}/{maxFloor}</Text>
            </View>
        </View>
    );
}