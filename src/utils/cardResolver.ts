import type {
    CardChoice,
    CardEffect,
    DungeonCard,
    ResolvedChoice,
    SwipeDirection,
} from "../types/game";

export function getChoiceByDirection(
    card: DungeonCard,
    direction: SwipeDirection
): CardChoice | undefined {
    return card.choices.find((choice) => choice.direction === direction);
}

export function resolveCardSwipe(
    card: DungeonCard,
    direction: SwipeDirection
): ResolvedChoice {
    const choice = getChoiceByDirection(card, direction);

    if (!choice) {
        return {
            result: "You wiggle dramatically, but the dungeon refuses to understand.",
            effects: {
            floorProgress: 1,
        },
    };
}

    return {
        result: choice.result,
        effects: normalizeEffects(choice.effects),
    };
}

function normalizeEffects(effects?: CardEffect): CardEffect {
    return {
        hp: effects?.hp ?? 0,
        gold: effects?.gold ?? 0,
        floorProgress: effects?.floorProgress ?? 0,
    };
}