import type { DungeonCard } from "../types/game";

export const dungeonCards: DungeonCard[] = [
  {
    id: "suspicious-soup",
    emoji: "🍲",
    title: "Suspicious Soup",
    description:
      "A bubbling cauldron smells like garlic, danger, and poor decisions.",
    choices: [
      {
        direction: "right",
        label: "Drink it",
        result: "You feel stronger. Also slightly haunted.",
        effects: { hp: 5 },
      },
      {
        direction: "left",
        label: "Ignore it",
        result: "The soup bubbles angrily. Wise choice.",
      },
      {
        direction: "down",
        label: "Flee soup crimes",
        result: "You escape the soup’s emotional pressure.",
        effects: { floorProgress: 1 },
      },
    ],
  },
  {
    id: "tax-goblin",
    emoji: "🧾",
    title: "Tax Goblin",
    description:
      "A goblin in tiny spectacles demands dungeon income tax. His clipboard is terrifying.",
    choices: [
      {
        direction: "right",
        label: "Pay him",
        result: "He stamps your forehead: FINANCIALLY ADEQUATE.",
        effects: { gold: -3 },
      },
      {
        direction: "left",
        label: "Refuse",
        result: "He bites your ankle for administrative reasons.",
        effects: { hp: -3 },
      },
      {
        direction: "up",
        label: "Challenge audit",
        result: "You confuse him with made-up deductions. You gain gold.",
        effects: { gold: 4 },
      },
    ],
  },
  {
    id: "sleepy-mimic",
    emoji: "📦",
    title: "Sleepy Mimic",
    description:
      "A treasure chest snores softly. Every few seconds it whispers, 'I am definitely furniture.'",
    choices: [
      {
        direction: "right",
        label: "Open it",
        result: "It yawns, nibbles you, then spits out coins.",
        effects: { hp: -4, gold: 8 },
      },
      {
        direction: "left",
        label: "Walk away",
        result: "The chest pretends not to be offended.",
      },
      {
        direction: "down",
        label: "Tiptoe away",
        result: "You flee with premium coward efficiency.",
        effects: { floorProgress: 1 },
      },
    ],
  },
  {
    id: "wizard-in-barrel",
    emoji: "🛢️",
    title: "Wizard in a Barrel",
    description:
      "A wizard pokes his beard out of a barrel and asks if Tuesday still exists.",
    choices: [
      {
        direction: "right",
        label: "Help him",
        result: "You explain calendars. He rewards your heroic bureaucracy.",
        effects: { gold: 5 },
      },
      {
        direction: "left",
        label: "Ignore barrel man",
        result: "The barrel mutters something legally questionable.",
      },
      {
        direction: "up",
        label: "Ask for magic",
        result: "He sneezes glitter into your lungs. Somehow, healing.",
        effects: { hp: 3 },
      },
    ],
  },
  {
    id: "angry-door",
    emoji: "🚪",
    title: "Angry Door",
    description:
      "A wooden door blocks the way. It has eyebrows. This feels unfair.",
    choices: [
      {
        direction: "right",
        label: "Kick it",
        result: "The door kicks back. You respect doors now.",
        effects: { hp: -4 },
      },
      {
        direction: "left",
        label: "Use handle",
        result: "The door opens, disappointed you were reasonable.",
      },
      {
        direction: "up",
        label: "Compliment it",
        result: "The door blushes and reveals hidden coins.",
        effects: { gold: 4 },
      },
    ],
  },
  {
    id: "pocket-dragon",
    emoji: "🐉",
    title: "Pocket Dragon",
    description:
      "A dragon the size of a sandwich guards a pile of exactly two coins.",
    choices: [
      {
        direction: "right",
        label: "Fight it",
        result: "Tiny flames. Large embarrassment. You get the coins.",
        effects: { hp: -3, gold: 2 },
      },
      {
        direction: "left",
        label: "Respect dragon",
        result: "The dragon nods like a tiny landlord.",
      },
      {
        direction: "down",
        label: "Back away",
        result: "You retreat from sandwich-scale danger.",
        effects: { floorProgress: 1 },
      },
    ],
  },
  {
    id: "enchanted-vending-machine",
    emoji: "🥤",
    title: "Enchanted Vending Machine",
    description:
      "It hums ancient magic and sells potions labeled 'probably fine.'",
    choices: [
      {
        direction: "right",
        label: "Buy potion",
        result: "It tastes like heroic battery acid.",
        effects: { gold: -4, hp: 6 },
      },
      {
        direction: "left",
        label: "Shake machine",
        result: "The machine wins the argument.",
        effects: { hp: -2 },
      },
      {
        direction: "up",
        label: "Insert lint",
        result: "The machine accepts your pocket fluff as currency.",
        effects: { hp: 2 },
      },
    ],
  },
  {
    id: "skeleton-band",
    emoji: "💀",
    title: "Skeleton Jazz Band",
    description:
      "Four skeletons play suspiciously smooth jazz. One has a ribcage xylophone.",
    choices: [
      {
        direction: "right",
        label: "Dance",
        result: "Your moves are cursed but profitable.",
        effects: { gold: 3, hp: -1 },
      },
      {
        direction: "left",
        label: "Boo them",
        result: "They boo you back in harmony.",
        effects: { hp: -2 },
      },
      {
        direction: "up",
        label: "Tip the band",
        result: "They play a healing solo. Smooth bones.",
        effects: { gold: -2, hp: 4 },
      },
    ],
  },
  {
    id: "trapdoor-with-sign",
    emoji: "🕳️",
    title: "Trapdoor With a Sign",
    description:
      "A sign reads: 'Definitely not a trapdoor.' The spelling of definitely is wrong.",
    choices: [
      {
        direction: "right",
        label: "Step on it",
        result: "It was a trapdoor. The sign was rude, not wrong.",
        effects: { hp: -5, floorProgress: 1 },
      },
      {
        direction: "left",
        label: "Avoid it",
        result: "You avoid basic dungeon typography.",
      },
      {
        direction: "up",
        label: "Jump over it",
        result: "Graceful. Heroic. Mildly unnecessary.",
        effects: { floorProgress: 1 },
      },
    ],
  },
  {
    id: "merchant-of-bad-ideas",
    emoji: "🧙",
    title: "Merchant of Bad Ideas",
    description:
      "A hooded merchant offers a mystery bag. It wiggles. He refuses to explain.",
    choices: [
      {
        direction: "right",
        label: "Buy bag",
        result: "The bag contains coins and a bitey mushroom.",
        effects: { gold: 7, hp: -3 },
      },
      {
        direction: "left",
        label: "Decline",
        result: "The merchant whispers, 'Coward,' but in customer service voice.",
      },
      {
        direction: "down",
        label: "Hide behind cape",
        result: "You flee the transaction.",
        effects: { floorProgress: 1 },
      },
    ],
  },
  {
    id: "healing-rat",
    emoji: "🐀",
    title: "Healing Rat",
    description:
      "A rat wearing a nurse hat offers you a bandage. The bandage is also cheese.",
    choices: [
      {
        direction: "right",
        label: "Accept care",
        result: "Medical cheese works better than expected.",
        effects: { hp: 4 },
      },
      {
        direction: "left",
        label: "Refuse cheese",
        result: "The rat writes something harsh on your chart.",
      },
      {
        direction: "up",
        label: "Thank rat",
        result: "Professional courtesy restores your soul.",
        effects: { hp: 2, gold: 1 },
      },
    ],
  },
  {
    id: "cursed-mirror",
    emoji: "🪞",
    title: "Cursed Mirror",
    description:
      "Your reflection has better armor and worse manners.",
    choices: [
      {
        direction: "right",
        label: "Argue",
        result: "You lose an argument with yourself. Classic.",
        effects: { hp: -2 },
      },
      {
        direction: "left",
        label: "Cover it",
        result: "The mirror mumbles fashion advice through the cloth.",
      },
      {
        direction: "up",
        label: "Compliment self",
        result: "Your reflection is stunned. Confidence heals.",
        effects: { hp: 3 },
      },
    ],
  },
  {
    id: "golden-snail",
    emoji: "🐌",
    title: "Golden Snail",
    description:
      "A golden snail slowly crosses the dungeon. It looks rich and emotionally unavailable.",
    choices: [
      {
        direction: "right",
        label: "Rob snail",
        result: "You monster. A slightly wealthier monster.",
        effects: { gold: 6 },
      },
      {
        direction: "left",
        label: "Let it pass",
        result: "The snail leaves a tiny blessing trail.",
        effects: { hp: 2 },
      },
      {
        direction: "down",
        label: "Outrun snail",
        result: "You barely manage it.",
        effects: { floorProgress: 1 },
      },
    ],
  },
  {
    id: "haunted-boots",
    emoji: "🥾",
    title: "Haunted Boots",
    description:
      "A pair of boots walks by itself. One boot seems more ambitious than the other.",
    choices: [
      {
        direction: "right",
        label: "Wear them",
        result: "They sprint directly into a wall. Bold footwear.",
        effects: { hp: -3, floorProgress: 1 },
      },
      {
        direction: "left",
        label: "Leave boots",
        result: "The boots stomp away, offended but stylish.",
      },
      {
        direction: "up",
        label: "Race them",
        result: "You win. The boots pay up.",
        effects: { gold: 3 },
      },
    ],
  },
  {
    id: "oracle-frog",
    emoji: "🐸",
    title: "Oracle Frog",
    description:
      "A frog on a velvet pillow croaks your future: 'Moist.'",
    choices: [
      {
        direction: "right",
        label: "Ask fortune",
        result: "The prophecy is damp but useful.",
        effects: { floorProgress: 1 },
      },
      {
        direction: "left",
        label: "Ignore frog",
        result: "The frog looks like it expected this.",
      },
      {
        direction: "up",
        label: "Pay tribute",
        result: "The frog blesses your wallet by not eating it.",
        effects: { gold: -1, hp: 4 },
      },
    ],
  },
  {
    id: "ceiling-spider-accountant",
    emoji: "🕷️",
    title: "Ceiling Spider Accountant",
    description:
      "A spider drops down holding invoices. This dungeon has too much paperwork.",
    choices: [
      {
        direction: "right",
        label: "Review invoices",
        result: "The math hurts more than the spider.",
        effects: { hp: -2 },
      },
      {
        direction: "left",
        label: "Burn papers",
        result: "The spider respects decisive management.",
        effects: { gold: 2 },
      },
      {
        direction: "down",
        label: "Duck and run",
        result: "You escape fiscal silk.",
        effects: { floorProgress: 1 },
      },
    ],
  },
  {
    id: "glowing-cheese",
    emoji: "🧀",
    title: "Glowing Cheese",
    description:
      "A wedge of cheese radiates power. Wizards probably warned someone about this.",
    choices: [
      {
        direction: "right",
        label: "Eat cheese",
        result: "You glow. The dungeon judges your snack choices.",
        effects: { hp: 5 },
      },
      {
        direction: "left",
        label: "Do not cheese",
        result: "A rare moment of restraint.",
      },
      {
        direction: "up",
        label: "Pocket cheese",
        result: "Your pocket becomes warm and valuable.",
        effects: { gold: 3 },
      },
    ],
  },
  {
    id: "tiny-bridge-troll",
    emoji: "🌉",
    title: "Tiny Bridge Troll",
    description:
      "A very small troll guards a very small bridge over a very dramatic puddle.",
    choices: [
      {
        direction: "right",
        label: "Pay toll",
        result: "He uses the coin as a shield. Adorable capitalism.",
        effects: { gold: -2 },
      },
      {
        direction: "left",
        label: "Step over him",
        result: "He attacks your shoelace.",
        effects: { hp: -1 },
      },
      {
        direction: "up",
        label: "Praise bridge",
        result: "The troll weeps and lets you pass quickly.",
        effects: { floorProgress: 1 },
      },
    ],
  },
  {
    id: "bag-of-screams",
    emoji: "🎒",
    title: "Bag of Screams",
    description:
      "A backpack lies on the floor, screaming into itself. Relatable.",
    choices: [
      {
        direction: "right",
        label: "Open it",
        result: "The screams escape. Some were coins.",
        effects: { gold: 5, hp: -2 },
      },
      {
        direction: "left",
        label: "Walk away",
        result: "The bag screams quieter, somehow worse.",
      },
      {
        direction: "down",
        label: "Run",
        result: "You flee from luggage-based trauma.",
        effects: { floorProgress: 1 },
      },
    ],
  },
  {
    id: "banana-knight",
    emoji: "🍌",
    title: "Banana Knight",
    description:
      "A knight in yellow armor challenges you to a duel. He has peel-based confidence.",
    choices: [
      {
        direction: "right",
        label: "Duel",
        result: "You slip, he slips, honor slips. Coins fall out.",
        effects: { hp: -3, gold: 4 },
      },
      {
        direction: "left",
        label: "Refuse duel",
        result: "He salutes with potassium dignity.",
      },
      {
        direction: "up",
        label: "Eat banana?",
        result: "Terrible idea. He was the banana.",
        effects: { hp: -5 },
      },
    ],
  },
];