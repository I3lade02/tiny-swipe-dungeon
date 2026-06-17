import { create } from "zustand";
import { dungeonCards } from "../data/cards";
import { GAME_RULES } from "../constants/theme";
import type {
  DungeonCard,
  PlayerState,
  RunStatus,
  SwipeDirection,
} from "../types/game";
import { randomItem } from "../utils/random";
import { resolveCardSwipe } from "../utils/cardResolver";
import { getBestFloor, saveBestFloor } from "../utils/storage";

type GameStore = {
  player: PlayerState;
  currentCard: DungeonCard | null;
  status: RunStatus;
  resultText: string;
  bestFloor: number;

  loadBestFloor: () => Promise<void>;
  startRun: () => void;
  resolveSwipe: (direction: SwipeDirection) => Promise<void>;
  goToMenu: () => void;
};

function getRandomCard(): DungeonCard {
  return randomItem(dungeonCards);
}

export const useGameStore = create<GameStore>((set, get) => ({
  player: {
    hp: GAME_RULES.startingHp,
    gold: GAME_RULES.startingGold,
    floor: 0,
  },
  currentCard: null,
  status: "menu",
  resultText: "",
  bestFloor: 0,

  loadBestFloor: async () => {
    const bestFloor = await getBestFloor();
    set({ bestFloor });
  },

  startRun: () => {
    set({
      player: {
        hp: GAME_RULES.startingHp,
        gold: GAME_RULES.startingGold,
        floor: 0,
      },
      currentCard: getRandomCard(),
      status: "playing",
      resultText: "The dungeon coughs politely. Your run begins.",
    });
  },

  resolveSwipe: async (direction) => {
    const { currentCard, player, bestFloor } = get();

    if (!currentCard) {
      return;
    }

    const resolved = resolveCardSwipe(currentCard, direction);
    const effects = resolved.effects;

    const nextHp = player.hp + (effects?.hp ?? 0);
    const nextGold = Math.max(0, player.gold + (effects?.gold ?? 0));
    const nextFloor = Math.min(
      GAME_RULES.maxFloor,
      player.floor + 1 + (effects?.floorProgress ?? 0)
    );

    const nextPlayer: PlayerState = {
      hp: nextHp,
      gold: nextGold,
      floor: nextFloor,
    };

    const nextStatus: RunStatus =
      nextHp <= 0
        ? "game-over"
        : nextFloor >= GAME_RULES.maxFloor
          ? "victory"
          : "playing";

    const nextBestFloor = Math.max(bestFloor, nextFloor);

    if (nextBestFloor > bestFloor) {
      await saveBestFloor(nextBestFloor);
    }

    set({
      player: nextPlayer,
      status: nextStatus,
      bestFloor: nextBestFloor,
      resultText: resolved.result,
      currentCard: nextStatus === "playing" ? getRandomCard() : currentCard,
    });
  },

  goToMenu: () => {
    set({
      status: "menu",
      currentCard: null,
      resultText: "",
    });
  },
}));