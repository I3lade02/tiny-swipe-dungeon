import AsyncStorage from "@react-native-async-storage/async-storage";

const BEST_FLOOR_KEY = "tiny-dungeon-swipe:best-floor";

export async function getBestFloor(): Promise<number> {
    try {
        const value = await AsyncStorage.getItem(BEST_FLOOR_KEY);
        return value ? Number(value) : 0;
    } catch {
        return 0;
    }
}

export async function saveBestFloor(floor: number): Promise<void> {
    try {
        await AsyncStorage.setItem(BEST_FLOOR_KEY, String(floor));
    } catch {
        //silent fail for MVP
    }
}