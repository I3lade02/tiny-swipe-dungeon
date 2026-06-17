import { useEffect } from "react";
import { Pressable, Text, View } from "react-native";
import { router } from "expo-router";
import { useGameStore } from "../src/store/gameStore";

export default function MainMenuScreen() {
  const bestFloor = useGameStore((state) => state.bestFloor);
  const loadBestFloor = useGameStore((state) => state.loadBestFloor);
  const startRun = useGameStore((state) => state.startRun);

  useEffect(() => {
    void loadBestFloor();
  }, [loadBestFloor]);

  const handleStart = () => {
    startRun();
    router.push("/game");
  };

  return (
    <View className="flex-1 items-center justify-center bg-stone-950 px-6">
      <Text className="text-center text-7xl">🗡️</Text>

      <Text className="mt-6 text-center text-5xl font-black text-amber-100">
        Tiny Dungeon Swipe
      </Text>

      <Text className="mt-4 text-center text-base leading-6 text-stone-300">
        Swipe through suspicious soup, tax goblins, haunted boots, and other
        fantasy paperwork.
      </Text>

      <View className="mt-8 rounded-3xl border border-amber-400/20 bg-stone-900 px-6 py-4">
        <Text className="text-center text-lg font-bold text-emerald-300">
          Best Floor: {bestFloor}
        </Text>
      </View>

      <Pressable
        onPress={handleStart}
        className="mt-8 w-full rounded-3xl bg-amber-400 px-6 py-5"
      >
        <Text className="text-center text-xl font-black text-stone-950">
          Start Run
        </Text>
      </Pressable>

      <Text className="mt-6 text-center text-xs uppercase tracking-[4px] text-stone-500">
        Left refuse • Right accept • Up brave • Down flee
      </Text>
    </View>
  );
}