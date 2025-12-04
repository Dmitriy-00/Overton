import { create } from 'zustand';
import type { GameState, Player, Card, Campaign } from '../types';
import { GamePhase } from '../types';
import { FACTIONS } from '../data/factions';
import audiencesData from '../data/audiences.json';
import triggersData from '../data/triggers.json';
import narrativesData from '../data/narratives.json';
import channelsData from '../data/channels.json';
import { createCampaign, calculateCampaignCost } from '../game-logic/campaign';

// Загружаем все карты
const ALL_CARDS: Card[] = [
  ...(audiencesData as unknown as Card[]),
  ...(triggersData as unknown as Card[]),
  ...(narrativesData as unknown as Card[]),
  ...(channelsData as unknown as Card[])
];

interface GameStore extends GameState {
  // Actions
  initGame: (playerCount: number) => void;
  selectCard: (cardId: string) => void;
  deselectCard: (cardId: string) => void;
  playCampaign: (cards: Campaign['cards']) => void;
  nextPhase: () => void;
  nextRound: () => void;

  // UI state
  selectedCards: {
    audience?: Card;
    trigger?: Card;
    narrative?: Card;
    channel?: Card;
  };
  clearSelectedCards: () => void;
}

export const useGameStore = create<GameStore>((set, get) => ({
  // Initial state
  round: 1,
  phase: GamePhase.PLANNING,
  maxRounds: 10,
  players: [],
  currentPlayerIndex: 0,
  cardMarket: [],
  eventDeck: [],
  publicAttention: 100,
  history: [],
  gameStatus: 'setup',
  selectedCards: {},

  // Initialize game
  initGame: (playerCount: number) => {
    const players: Player[] = [];

    for (let i = 0; i < playerCount; i++) {
      const faction = FACTIONS[i % FACTIONS.length];

      players.push({
        id: `player_${i + 1}`,
        name: `Игрок ${i + 1}`,
        faction,
        resources: { ...faction.startingResources },
        hand: getRandomCards(8), // Начальная рука
        activeCampaigns: [],
        completedCampaigns: [],
        actionsThisTurn: []
      });
    }

    set({
      players,
      round: 1,
      phase: GamePhase.PLANNING,
      currentPlayerIndex: 0,
      cardMarket: getRandomCards(5),
      gameStatus: 'playing',
      publicAttention: 100
    });
  },

  // Select card for campaign building
  selectCard: (cardId: string) => {
    const card = ALL_CARDS.find(c => c.id === cardId);
    if (!card) return;

    const { selectedCards } = get();
    const slotKey = card.type as keyof typeof selectedCards;

    set({
      selectedCards: {
        ...selectedCards,
        [slotKey]: card
      }
    });
  },

  // Deselect card
  deselectCard: (cardId: string) => {
    const { selectedCards } = get();
    const card = Object.values(selectedCards).find(c => c?.id === cardId);
    if (!card) return;

    const slotKey = card.type as keyof typeof selectedCards;

    const newSelected = { ...selectedCards };
    delete newSelected[slotKey];

    set({ selectedCards: newSelected });
  },

  // Clear all selected cards
  clearSelectedCards: () => {
    set({ selectedCards: {} });
  },

  // Play campaign
  playCampaign: (cards: Campaign['cards']) => {
    const { players, currentPlayerIndex } = get();
    const currentPlayer = players[currentPlayerIndex];

    // Create campaign
    const campaign = createCampaign(currentPlayer.id, cards);
    const cost = calculateCampaignCost(campaign);

    // Check if player can afford
    if (
      currentPlayer.resources.budget < cost.budget ||
      currentPlayer.resources.time < cost.time ||
      currentPlayer.resources.trust < cost.trust
    ) {
      alert('Недостаточно ресурсов!');
      return;
    }

    // Deduct resources
    currentPlayer.resources.budget -= cost.budget;
    currentPlayer.resources.time -= cost.time;
    currentPlayer.resources.trust -= cost.trust;

    // Add attention
    currentPlayer.resources.attention += campaign.attentionGained;

    // Add campaign to player
    currentPlayer.activeCampaigns.push(campaign);

    // Remove cards from hand
    const cardIds = [cards.audience.id, cards.trigger.id, cards.narrative.id, cards.channel.id];
    currentPlayer.hand = currentPlayer.hand.filter(c => !cardIds.includes(c.id));

    // Update state
    set({
      players: [...players]
    });

    // Clear selection
    get().clearSelectedCards();
  },

  // Next phase
  nextPhase: () => {
    const { phase } = get();
    const phases = [GamePhase.EVENT, GamePhase.PLANNING, GamePhase.EXECUTION, GamePhase.CONSEQUENCES];
    const currentIndex = phases.indexOf(phase);
    const nextPhase = phases[(currentIndex + 1) % phases.length];

    if (nextPhase === GamePhase.EVENT) {
      // Next round
      get().nextRound();
    } else {
      set({ phase: nextPhase });
    }
  },

  // Next round
  nextRound: () => {
    const { round, maxRounds, players } = get();

    if (round >= maxRounds) {
      // Game over
      set({ gameStatus: 'finished' });
      return;
    }

    // Refresh resources
    players.forEach(player => {
      const modifiers = player.faction.modifiers || {};
      player.resources.budget += modifiers.budgetPerTurn || 3;
      player.resources.time += modifiers.timePerTurn || 2;

      // Draw cards
      player.hand.push(...getRandomCards(2));
    });

    set({
      round: round + 1,
      phase: GamePhase.PLANNING,
      players: [...players]
    });
  }
}));

// Helper function to get random cards
function getRandomCards(count: number): Card[] {
  const shuffled = [...ALL_CARDS].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
}
