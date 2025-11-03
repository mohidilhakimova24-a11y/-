
export enum GameState {
  START_SCREEN,
  MISSION_BRIEFING,
  IN_MISSION,
  MISSION_COMPLETE,
  FINAL_BATTLE,
  GAME_OVER,
  VICTORY,
}

export enum Character {
  NARRATOR,
  ASTROBOT,
  LYRA,
  NECRON,
  PLAYER,
  SYSTEM,
}

export enum ProblemType {
  ADDITION,
  ADD_SUBTRACT,
  WORD_PROBLEM,
  MULTIPLY_DIVIDE,
  FINAL_BOSS,
}

export interface Mission {
  name: string;
  description: string;
  problemType: ProblemType;
  problemsToSolve: number;
  rankAwarded: string;
}

export interface GameMessage {
  character: Character;
  text: string;
  isProblem?: boolean;
}

export interface Problem {
  question: string;
  answer: number;
}

export enum LootItem {
  STAR_SPARKLE = "🌟 Звёздная Искорка",
  REPAIR_KIT = "🔧 Набор для починки корабля",
  MIND_CRYSTAL = "💎 Кристалл Разума",
  PHOTON_FEATHER = "✨ Фотонное перо",
}
