import type { Faction } from '../types';
import { FactionType } from '../types';

export const FACTIONS: Faction[] = [
  {
    id: 'faction_state',
    type: FactionType.STATE,
    name: 'Государство',
    description: 'Вы контролируете государственные институты. У вас есть доступ к административным ресурсам и традиционным СМИ.',

    startingResources: {
      budget: 10,
      time: 5,
      trust: 10,
      attention: 25
    },

    specialAbility: {
      name: 'Административный ресурс',
      description: 'Раз в 3 раунда: получить +5 бюджета или блокировать кампанию оппонента',
      effect: 'admin_resource'
    },

    victoryCondition: {
      type: 'attention',
      description: 'Контролировать 40+ внимания в конце игры',
      target: 40
    },

    modifiers: {
      budgetPerTurn: 3,
      timePerTurn: 2
    }
  },
  {
    id: 'faction_corporate',
    type: FactionType.CORPORATE,
    name: 'Корпорации',
    description: 'Вы представляете бизнес-интересы. У вас огромный бюджет, но ограниченное время.',

    startingResources: {
      budget: 15,
      time: 3,
      trust: 10,
      attention: 20
    },

    specialAbility: {
      name: 'Финансовое превосходство',
      description: 'Раз в игру: удвоить бюджет следующей кампании',
      effect: 'double_budget'
    },

    victoryCondition: {
      type: 'influence',
      description: 'Иметь 30+ внимания и 8+ доверия в конце игры',
      target: 30
    },

    modifiers: {
      budgetPerTurn: 5,
      timePerTurn: 1
    }
  },
  {
    id: 'faction_movement',
    type: FactionType.MOVEMENT,
    name: 'Массовое движение',
    description: 'Вы - народная сила снизу. Мало ресурсов, но высокая мобилизация.',

    startingResources: {
      budget: 5,
      time: 7,
      trust: 10,
      attention: 15
    },

    specialAbility: {
      name: 'Вирусный протест',
      description: 'Кампании в соцсетях получают +3 силы. Низовые сети стоят -1 время',
      effect: 'viral_boost'
    },

    victoryCondition: {
      type: 'attention',
      description: 'Контролировать 35+ внимания ИЛИ провести 6+ успешных кампаний',
      target: 35
    },

    modifiers: {
      budgetPerTurn: 2,
      timePerTurn: 3
    }
  },
  {
    id: 'faction_intellectual',
    type: FactionType.INTELLECTUAL,
    name: 'Интеллектуалы',
    description: 'Вы полагаетесь на факты и экспертизу. Медленно, но верно.',

    startingResources: {
      budget: 8,
      time: 5,
      trust: 10,
      attention: 10
    },

    specialAbility: {
      name: 'Экспертиза',
      description: 'Ваши кампании с высокой верифицируемостью (7+) не могут быть опровергнуты',
      effect: 'fact_check_immunity'
    },

    victoryCondition: {
      type: 'trust',
      description: 'Иметь 8+ доверие и 25+ внимания в конце игры',
      target: 25
    },

    modifiers: {
      budgetPerTurn: 3,
      timePerTurn: 2,
      trustLossMultiplier: 0.5  // Теряют доверие медленнее
    }
  }
];
