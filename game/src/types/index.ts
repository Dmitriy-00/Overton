// Типы карт
export const CardType = {
  AUDIENCE: 'audience',
  TRIGGER: 'trigger',
  NARRATIVE: 'narrative',
  CHANNEL: 'channel'
} as const;

export type CardType = typeof CardType[keyof typeof CardType];

// Синергия между картами
export interface Synergy {
  withCard: string;           // ID или тип карты
  bonus: number;              // Бонус к силе
  condition?: string;         // Условие активации
}

// Антисинергия (штраф)
export interface AntiSynergy {
  withCard: string;
  penalty: number;
  reason?: string;
}

// Стоимость карты
export interface CardCost {
  budget: number;
  time: number;
  trust: number;
}

// Карта
export interface Card {
  id: string;
  type: CardType;
  name: string;
  description: string;

  // Параметры (0-10)
  strength?: number;          // Сила эффекта
  virality?: number;          // Вирусность
  durability?: number;        // Долговечность
  verifiability?: number;     // Верифицируемость
  ethicalCost?: number;       // Этическая цена

  // Стоимость
  cost: CardCost;

  // Синергии
  synergies: Synergy[];
  antiSynergies?: AntiSynergy[];

  // Эффекты
  effect: string;             // Описание эффекта
  specialAbility?: string;    // Особая способность

  // Дополнительные характеристики
  size?: number;              // Размер аудитории
  engagement?: number;        // Вовлечённость
  loyalty?: number;           // Лояльность
  vulnerabilities?: Record<string, number>; // Уязвимости
  speed?: number;             // Скорость действия
}

// Кампания (комбинация из 4 карт)
export interface Campaign {
  id: string;
  playerId: string;

  cards: {
    audience: Card;
    trigger: Card;
    narrative: Card;
    channel: Card;
  };

  // Рассчитанные значения
  totalStrength: number;
  attentionGained: number;
  duration: number;           // Раундов

  status: 'active' | 'completed' | 'countered';
  turnsRemaining: number;
}

// Ресурсы игрока
export interface Resources {
  budget: number;
  time: number;
  trust: number;
  attention: number;          // Доля внимания (0-100)
}

// Фракция
export const FactionType = {
  STATE: 'state',
  CORPORATE: 'corporate',
  MOVEMENT: 'movement',
  INTELLECTUAL: 'intellectual'
} as const;

export type FactionType = typeof FactionType[keyof typeof FactionType];

// Особая способность фракции
export interface SpecialAbility {
  name: string;
  description: string;
  cooldown?: number;
  effect: string;
}

// Условие победы
export interface VictoryCondition {
  type: 'attention' | 'trust' | 'influence' | 'custom';
  description: string;
  target?: number;
}

// Фракция
export interface Faction {
  id: string;
  type: FactionType;
  name: string;
  description: string;

  startingResources: Resources;

  specialAbility: SpecialAbility;
  victoryCondition: VictoryCondition;

  // Модификаторы фракции
  modifiers?: {
    budgetPerTurn?: number;
    timePerTurn?: number;
    trustLossMultiplier?: number;
  };
}

// Игрок
export interface Player {
  id: string;
  name: string;
  faction: Faction;

  resources: Resources;

  hand: Card[];               // Карты в руке
  activeCampaigns: Campaign[];
  completedCampaigns: Campaign[];

  // История
  actionsThisTurn: GameAction[];
}

// Фазы игры
export const GamePhase = {
  EVENT: 'event',
  PLANNING: 'planning',
  EXECUTION: 'execution',
  CONSEQUENCES: 'consequences'
} as const;

export type GamePhase = typeof GamePhase[keyof typeof GamePhase];

// События
export interface GameEvent {
  id: string;
  name: string;
  description: string;
  effect: string;

  // Модификаторы события
  modifiers?: {
    attentionMultiplier?: number;
    budgetChange?: number;
    timeChange?: number;
    trustChange?: number;
  };

  specialEffect?: (gameState: GameState) => void;
}

// Действие игрока
export interface GameAction {
  id: string;
  playerId: string;
  round: number;
  phase: GamePhase;

  type: 'play_card' | 'launch_campaign' | 'use_ability' | 'pass';

  // Данные действия
  cardIds?: string[];
  campaignId?: string;

  timestamp: number;
  description: string;
}

// Состояние игры
export interface GameState {
  round: number;              // Текущий раунд (1-10)
  phase: GamePhase;           // Текущая фаза
  maxRounds: number;          // Обычно 10

  players: Player[];
  currentPlayerIndex: number;

  cardMarket: Card[];         // Доступные карты для покупки
  eventDeck: GameEvent[];     // События
  currentEvent?: GameEvent;

  publicAttention: number;    // Общее внимание (100)

  history: GameAction[];      // История действий

  // Статус игры
  gameStatus: 'setup' | 'playing' | 'finished';
  winner?: Player;
}

// Статистика игры (для рефлексии)
export interface GameStats {
  gameId: string;
  players: {
    playerId: string;
    playerName: string;
    faction: FactionType;
    finalAttention: number;
    campaignsLaunched: number;
    techniquesUsed: string[];
  }[];

  totalRounds: number;
  duration: number; // в минутах

  mostUsedTechniques: string[];
  controversialMoments: string[];
}

// Инсайт игрока (рефлексия)
export interface PlayerInsight {
  gameId: string;
  playerId: string;

  insights: string[];
  realWorldConnections: string[];
  learnings: string[];

  timestamp: number;
}
