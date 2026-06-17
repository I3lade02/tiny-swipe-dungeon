export type SwipeDirection = "left" | "right" | "up" | "down";

export type CardEffect = {
    hp?: number;
    gold?: number;
    floorProgress?: number;
};

export type CardChoice = {
    direction: SwipeDirection;
    label: string;
    result: string;
    effects?: CardEffect;
};

export type DungeonCard = {
    id: string;
    emoji: string;
    title: string;
    description: string;
    choices: CardChoice[];
};

export type RunStatus = "menu" | "playing" | "victory" | "game-over";

export type PlayerState = {
    hp: number;
    gold: number;
    floor: number;
};

export type ResolvedChoice = {
    result: string;
    effects?: CardEffect;
};