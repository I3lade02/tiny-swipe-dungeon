import { Modal, Pressable, Text, View } from "react-native";
import type { RunStatus } from "../types/game";

type GameOverModalProps = {
  visible: boolean;
  status: RunStatus;
  finalFloor: number;
  gold: number;
  onRestart: () => void;
  onMenu: () => void;
};

export function GameOverModal({
  visible,
  status,
  finalFloor,
  gold,
  onRestart,
  onMenu,
}: GameOverModalProps) {
  const isVictory = status === "victory";

  return (
    <Modal visible={visible} transparent animationType="fade">
      <View className="flex-1 items-center justify-center bg-black/80 px-6">
        <View className="w-full rounded-[32px] border border-amber-400/30 bg-stone-950 p-6">
          <Text className="text-center text-5xl">{isVictory ? "🏆" : "💀"}</Text>

          <Text className="mt-4 text-center text-3xl font-black text-amber-100">
            {isVictory ? "Victory!" : "Run Over"}
          </Text>

          <Text className="mt-3 text-center text-base leading-6 text-stone-300">
            {isVictory
              ? "You survived the dungeon. The dungeon is frankly embarrassed."
              : "The dungeon folds you neatly and stores you in a cursed drawer."}
          </Text>

          <View className="mt-6 rounded-2xl bg-stone-900 p-4">
            <Text className="text-center text-lg font-bold text-emerald-300">
              Final Floor: {finalFloor}
            </Text>
            <Text className="mt-2 text-center text-lg font-bold text-yellow-300">
              Gold Collected: {gold}
            </Text>
          </View>

          <Pressable
            onPress={onRestart}
            className="mt-6 rounded-2xl bg-amber-400 px-5 py-4"
          >
            <Text className="text-center text-lg font-black text-stone-950">
              Restart Run
            </Text>
          </Pressable>

          <Pressable
            onPress={onMenu}
            className="mt-3 rounded-2xl border border-amber-400/40 px-5 py-4"
          >
            <Text className="text-center text-lg font-bold text-amber-200">
              Back to Menu
            </Text>
          </Pressable>
        </View>
      </View>
    </Modal>
  );
}