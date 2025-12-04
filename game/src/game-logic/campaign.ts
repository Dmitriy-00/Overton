import type { Card, Campaign } from '../types';

/**
 * Проверяет синергию между двумя картами
 */
export function checkSynergy(card1: Card, card2: Card): number {
  if (!card1.synergies) return 0;

  const synergy = card1.synergies.find(s =>
    s.withCard === card2.id || s.withCard === card2.type
  );

  return synergy ? synergy.bonus : 0;
}

/**
 * Проверяет антисинергию между двумя картами
 */
export function checkAntiSynergy(card1: Card, card2: Card): number {
  if (!card1.antiSynergies) return 0;

  const antiSynergy = card1.antiSynergies.find(a =>
    a.withCard === card2.id || a.withCard === card2.type
  );

  return antiSynergy ? antiSynergy.penalty : 0;
}

/**
 * Рассчитывает все синергии в кампании
 */
export function calculateCampaignSynergies(campaign: Campaign): number {
  const { audience, trigger, narrative, channel } = campaign.cards;
  let totalBonus = 0;

  // Синергия аудитории с триггером
  totalBonus += checkSynergy(audience, trigger);
  totalBonus += checkSynergy(trigger, audience);

  // Синергия аудитории с нарративом
  totalBonus += checkSynergy(audience, narrative);
  totalBonus += checkSynergy(narrative, audience);

  // Синергия триггера с нарративом
  totalBonus += checkSynergy(trigger, narrative);
  totalBonus += checkSynergy(narrative, trigger);

  // Синергия нарратива с каналом
  totalBonus += checkSynergy(narrative, channel);
  totalBonus += checkSynergy(channel, narrative);

  // Синергия триггера с каналом
  totalBonus += checkSynergy(trigger, channel);
  totalBonus += checkSynergy(channel, trigger);

  // Синергия аудитории с каналом
  totalBonus += checkSynergy(audience, channel);
  totalBonus += checkSynergy(channel, audience);

  return totalBonus;
}

/**
 * Рассчитывает все антисинергии в кампании
 */
export function calculateCampaignAntiSynergies(campaign: Campaign): number {
  const { audience, trigger, narrative, channel } = campaign.cards;
  let totalPenalty = 0;

  const cards = [audience, trigger, narrative, channel];

  for (let i = 0; i < cards.length; i++) {
    for (let j = i + 1; j < cards.length; j++) {
      totalPenalty += checkAntiSynergy(cards[i], cards[j]);
      totalPenalty += checkAntiSynergy(cards[j], cards[i]);
    }
  }

  return totalPenalty;
}

/**
 * Рассчитывает базовую силу кампании
 */
export function calculateBaseStrength(campaign: Campaign): number {
  const { trigger, narrative, channel } = campaign.cards;

  let baseStrength = 0;

  // Сила триггера
  if (trigger.strength) baseStrength += trigger.strength;

  // Сила нарратива
  if (narrative.strength) baseStrength += narrative.strength;

  // Вклад канала (вирусность)
  if (channel.virality) baseStrength += Math.floor(channel.virality / 3);

  return baseStrength;
}

/**
 * Рассчитывает общую силу кампании с учётом всех факторов
 */
export function calculateCampaignStrength(campaign: Campaign): number {
  // 1. Базовая сила
  const baseStrength = calculateBaseStrength(campaign);

  // 2. Синергии
  const synergyBonus = calculateCampaignSynergies(campaign);

  // 3. Антисинергии (штрафы)
  const antiSynergyPenalty = calculateCampaignAntiSynergies(campaign);

  // 4. Итоговая сила
  const totalStrength = baseStrength + synergyBonus - antiSynergyPenalty;

  return Math.max(0, totalStrength); // Не может быть меньше 0
}

/**
 * Конвертирует силу кампании в внимание (attention)
 */
export function strengthToAttention(strength: number): number {
  // Формула: примерно 1/3 от силы, округление вниз
  return Math.floor(strength / 3);
}

/**
 * Рассчитывает длительность кампании (в раундах)
 */
export function calculateCampaignDuration(campaign: Campaign): number {
  const { narrative, channel } = campaign.cards;

  let baseDuration = 1; // Минимум 1 раунд

  // Долговечность нарратива влияет на длительность
  if (narrative.durability && narrative.durability >= 7) {
    baseDuration += 1;
  }

  // Особые способности канала могут продлить кампанию
  if (channel.specialAbility?.includes('раунд')) {
    baseDuration += 1;
  }

  return baseDuration;
}

/**
 * Рассчитывает общую стоимость кампании
 */
export function calculateCampaignCost(campaign: Campaign) {
  const { audience, trigger, narrative, channel } = campaign.cards;

  return {
    budget: audience.cost.budget + trigger.cost.budget + narrative.cost.budget + channel.cost.budget,
    time: audience.cost.time + trigger.cost.time + narrative.cost.time + channel.cost.time,
    trust: audience.cost.trust + trigger.cost.trust + narrative.cost.trust + channel.cost.trust
  };
}

/**
 * Проверяет, все ли слоты кампании заполнены
 */
export function isCampaignComplete(cards: Partial<Campaign['cards']>): boolean {
  return !!(cards.audience && cards.trigger && cards.narrative && cards.channel);
}

/**
 * Создаёт объект кампании из карт
 */
export function createCampaign(
  playerId: string,
  cards: Campaign['cards']
): Campaign {
  const campaign: Campaign = {
    id: `campaign_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
    playerId,
    cards,
    totalStrength: 0,
    attentionGained: 0,
    duration: 1,
    status: 'active',
    turnsRemaining: 1
  };

  // Рассчитать параметры
  campaign.totalStrength = calculateCampaignStrength(campaign);
  campaign.attentionGained = strengthToAttention(campaign.totalStrength);
  campaign.duration = calculateCampaignDuration(campaign);
  campaign.turnsRemaining = campaign.duration;

  return campaign;
}

/**
 * Получает описание всех синергий в кампании (для UI)
 */
export function getCampaignSynergyDescription(campaign: Campaign): string[] {
  const { audience, trigger, narrative, channel } = campaign.cards;
  const descriptions: string[] = [];
  const cards = [
    { card: audience, name: audience.name },
    { card: trigger, name: trigger.name },
    { card: narrative, name: narrative.name },
    { card: channel, name: channel.name }
  ];

  for (let i = 0; i < cards.length; i++) {
    for (let j = i + 1; j < cards.length; j++) {
      const bonus = checkSynergy(cards[i].card, cards[j].card) +
                     checkSynergy(cards[j].card, cards[i].card);

      if (bonus > 0) {
        descriptions.push(`${cards[i].name} + ${cards[j].name}: +${bonus}`);
      }

      const penalty = checkAntiSynergy(cards[i].card, cards[j].card) +
                       checkAntiSynergy(cards[j].card, cards[i].card);

      if (penalty > 0) {
        descriptions.push(`${cards[i].name} + ${cards[j].name}: -${penalty}`);
      }
    }
  }

  return descriptions;
}
