import { useEffect } from "react";
import { Pressable, Text, View } from "react-native";
import { router } from "expo-router";
import * as Haptics from "expo-haptics";
import { DungeonCard } from "../src/components/DungeonCard";
import { GameOverModal } from "../src/components/GameOverModal";
import { StatBar } from "../src/components/StatBar";
import { GAME_RULES } from "../src/constants/theme";
import { useGameStore } from "../src/store/gameStore";
import type { SwipeDirection } from "../src/types/game";

export default function GameScreen() {
  const player = useGameStore((state) => state.player);
  const currentCard = useGameStore((state) => state.currentCard);
  const status = useGameStore((state) => state.status);
  const resultText = useGameStore((state) => state.resultText);
  const startRun = useGameStore((state) => state.startRun);
  const resolveSwipe = useGameStore((state) => state.resolveSwipe);
  const goToMenu = useGameStore((state) => state.goToMenu);

  useEffect(() => {
    if (!currentCard && status !== "playing") {
      startRun();
    }
  }, [currentCard, status, startRun]);

  const handleSwipe = async (direction: SwipeDirection) => {
    await Haptics.selectionAsync();
    await resolveSwipe(direction);
  };

  const handleRestart = () => {
    startRun();
  };

  const handleMenu = () => {
    goToMenu();
    router.replace("/");
  };

  const runEnded = status === "game-over" || status === "victory";

  return (
    <View className="flex-1 bg-stone-950 px-5 pb-8 pt-14">
      <View className="flex-row items-center justify-between">
        <Text className="text-2xl font-black text-amber-100">Dungeon Run</Text>

        <Pressable
          onPress={handleMenu}
          className="rounded-full border border-amber-400/30 px-4 py-2"
        >
          <Text className="font-bold text-amber-200">Menu</Text>
        </Pressable>
      </View>

      <View className="mt-5">
        <StatBar
          hp={player.hp}
          gold={player.gold}
          floor={player.floor}
          maxFloor={GAME_RULES.maxFloor}
        />
      </View>

      <View className="mt-5 min-h-[64px] justify-center rounded-3xl bg-stone-900/70 px-4 py-3">
        <Text className="text-center text-sm leading-5 text-stone-300">
          {resultText || "The dungeon waits. It is probably chewing something."}
        </Text>
      </View>

      <View className="flex-1 items-center justify-center">
        {currentCard ? (
          <DungeonCard card={currentCard} onSwipe={handleSwipe} />
        ) : (
          <Text className="text-stone-400">Summoning dungeon nonsense...</Text>
        )}
      </View>

      <Text className="text-center text-xs uppercase tracking-[3px] text-stone-500">
        Swipe the card to choose your fate
      </Text>

      <GameOverModal
        visible={runEnded}
        status={status}
        finalFloor={player.floor}
        gold={player.gold}
        onRestart={handleRestart}
        onMenu={handleMenu}
      />
    </View>
  );
}