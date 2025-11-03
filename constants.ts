
import { Mission, ProblemType, LootItem } from './types';

export const INITIAL_ENERGY = 10;
export const MAX_ENERGY = 20;

export const RANKS = [
  'Кадет',
  'Навигатор',
  'Пилот',
  'Офицер',
  'Звёздный Герой',
];

export const MISSIONS: Mission[] = [
  {
    name: 'Лунная Академия',
    description: 'Начнём с основ! Реши несколько примеров на сложение, чтобы откалибровать наши системы.',
    problemType: ProblemType.ADDITION,
    problemsToSolve: 3,
    rankAwarded: RANKS[1],
  },
  {
    name: 'Пояс Разбитых Астероидов',
    description: 'Осторожно! Здесь нужно быстро считать, чтобы уворачиваться. Примеры на сложение и вычитание.',
    problemType: ProblemType.ADD_SUBTRACT,
    problemsToSolve: 4,
    rankAwarded: RANKS[2],
  },
  {
    name: 'Туманность Эхо',
    description: 'Сигналы искажены! Придётся решать текстовые задачи, чтобы понять, куда лететь дальше.',
    problemType: ProblemType.WORD_PROBLEM,
    problemsToSolve: 3,
    rankAwarded: RANKS[3],
  },
  {
    name: 'Орбита Голубой Звезды',
    description: 'Мы ускоряемся! Примеры на умножение и простое деление помогут нам набрать световую скорость.',
    problemType: ProblemType.MULTIPLY_DIVIDE,
    problemsToSolve: 4,
    rankAwarded: RANKS[4],
  },
  {
    name: 'Чернорёс Не́крон-Тумануса',
    description: 'Вот он, источник Тёмного Праха! Финальная битва. Готовься к самым сложным вызовам!',
    problemType: ProblemType.FINAL_BOSS,
    problemsToSolve: 3,
    rankAwarded: 'Герой Светящихся Звёзд',
  },
];

export const LOOT_TABLE: { item: LootItem; effect: string }[] = [
  {
    item: LootItem.STAR_SPARKLE,
    effect: 'Ваша энергия мгновенно пополнилась на 5 единиц!',
  },
  {
    item: LootItem.REPAIR_KIT,
    effect: 'Корпус "Starling-1" блестит как новенький!',
  },
  { item: LootItem.MIND_CRYSTAL, effect: 'Даёт подсказку на следующем уровне.' },
  {
    item: LootItem.PHOTON_FEATHER,
    effect: 'Оно красиво переливается в свете звёзд. Просто прикольный предмет!',
  },
];
