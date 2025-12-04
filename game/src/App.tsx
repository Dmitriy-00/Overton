import { useEffect } from 'react';
import { useGameStore } from './store/gameStore';
import { GameCard } from './components/Card/GameCard';
import { CardType } from './types';
import { motion } from 'framer-motion';
import {
  calculateCampaignStrength,
  getCampaignSynergyDescription,
  isCampaignComplete
} from './game-logic/campaign';

function App() {
  const {
    players,
    currentPlayerIndex,
    round,
    phase,
    gameStatus,
    selectedCards,
    initGame,
    selectCard,
    deselectCard,
    playCampaign,
    nextPhase
  } = useGameStore();

  useEffect(() => {
    if (gameStatus === 'setup') {
      initGame(2); // Инициализация игры для 2 игроков
    }
  }, [gameStatus, initGame]);

  if (gameStatus === 'setup' || players.length === 0) {
    return (
      <div className="min-h-screen bg-primary flex items-center justify-center">
        <div className="text-white text-2xl">Загрузка игры...</div>
      </div>
    );
  }

  const currentPlayer = players[currentPlayerIndex];

  const handleCardClick = (cardId: string) => {
    const isSelected = Object.values(selectedCards).some(c => c?.id === cardId);

    if (isSelected) {
      deselectCard(cardId);
    } else {
      selectCard(cardId);
    }
  };

  const handleLaunchCampaign = () => {
    if (isCampaignComplete(selectedCards)) {
      playCampaign(selectedCards as any);
    }
  };

  const isComplete = isCampaignComplete(selectedCards);

  // Calculate preview if complete
  let campaignPreview = null;
  if (isComplete) {
    const mockCampaign: any = {
      id: 'preview',
      playerId: currentPlayer.id,
      cards: selectedCards,
      status: 'active',
      turnsRemaining: 1
    };

    const strength = calculateCampaignStrength(mockCampaign);
    const synergies = getCampaignSynergyDescription(mockCampaign);

    campaignPreview = { strength, synergies };
  }

  return (
    <div className="min-h-screen bg-primary text-white">
      {/* Header */}
      <header className="bg-secondary border-b border-gray-700 p-4">
        <div className="container mx-auto flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-accent">Последний Протокол</h1>
            <p className="text-sm text-gray-400">Игра о медиа-манипуляциях и критическом мышлении</p>
          </div>
          <div className="flex space-x-6">
            <div className="text-center">
              <div className="text-2xl font-bold">{round}/10</div>
              <div className="text-xs text-gray-400">Раунд</div>
            </div>
            <div className="text-center">
              <div className="text-lg font-bold capitalize">{phase}</div>
              <div className="text-xs text-gray-400">Фаза</div>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto p-6">
        {/* Player Info */}
        <div className="mb-6 bg-secondary p-4 rounded-lg">
          <div className="flex justify-between items-center">
            <div>
              <h2 className="text-xl font-bold">{currentPlayer.name}</h2>
              <p className="text-sm text-gray-400">{currentPlayer.faction.name}</p>
            </div>
            <div className="flex space-x-6">
              <div className="text-center">
                <div className="text-2xl">💰 {currentPlayer.resources.budget}</div>
                <div className="text-xs text-gray-400">Бюджет</div>
              </div>
              <div className="text-center">
                <div className="text-2xl">⏰ {currentPlayer.resources.time}</div>
                <div className="text-xs text-gray-400">Время</div>
              </div>
              <div className="text-center">
                <div className="text-2xl">🎭 {currentPlayer.resources.trust}</div>
                <div className="text-xs text-gray-400">Доверие</div>
              </div>
              <div className="text-center">
                <div className="text-2xl">👁️ {currentPlayer.resources.attention}</div>
                <div className="text-xs text-gray-400">Внимание</div>
              </div>
            </div>
          </div>
        </div>

        {/* Campaign Builder */}
        <div className="mb-6">
          <h3 className="text-lg font-bold mb-4">Конструктор кампании</h3>
          <div className="grid grid-cols-4 gap-4 mb-4">
            {[CardType.AUDIENCE, CardType.TRIGGER, CardType.NARRATIVE, CardType.CHANNEL].map((type) => {
              const card = selectedCards[type];
              const labels = {
                [CardType.AUDIENCE]: 'АУДИТОРИЯ',
                [CardType.TRIGGER]: 'ТРИГГЕР',
                [CardType.NARRATIVE]: 'НАРРАТИВ',
                [CardType.CHANNEL]: 'КАНАЛ'
              };

              return (
                <div
                  key={type}
                  className={`border-2 border-dashed rounded-lg p-4 min-h-[100px] flex flex-col items-center justify-center ${
                    card ? 'border-yellow-400 bg-yellow-400/10' : 'border-gray-600'
                  }`}
                >
                  {card ? (
                    <div className="text-center">
                      <div className="text-sm font-bold text-yellow-400 mb-1">{labels[type]}</div>
                      <div className="text-xs">{card.name}</div>
                    </div>
                  ) : (
                    <div className="text-gray-500 text-sm text-center">
                      Выберите<br />{labels[type]}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {isComplete && campaignPreview && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-green-900/30 border border-green-500 rounded-lg p-4"
            >
              <div className="flex justify-between items-center mb-3">
                <div>
                  <div className="text-lg font-bold">Предпросмотр кампании</div>
                  <div className="text-sm text-gray-400">
                    Общая сила: <span className="text-green-400 font-bold">{campaignPreview.strength}</span>
                  </div>
                </div>
                <button
                  onClick={handleLaunchCampaign}
                  className="bg-green-600 hover:bg-green-700 px-6 py-2 rounded-lg font-bold transition-colors"
                >
                  🚀 Запустить кампанию
                </button>
              </div>

              {campaignPreview.synergies.length > 0 && (
                <div className="mt-3">
                  <div className="text-sm font-bold mb-2">Синергии:</div>
                  <div className="space-y-1">
                    {campaignPreview.synergies.map((s, i) => (
                      <div key={i} className="text-xs text-gray-300">• {s}</div>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          )}
        </div>

        {/* Player Hand */}
        <div>
          <h3 className="text-lg font-bold mb-4">Ваша рука ({currentPlayer.hand.length} карт)</h3>
          <div className="flex gap-4 overflow-x-auto pb-4">
            {currentPlayer.hand.map((card) => (
              <div key={card.id}>
                <GameCard
                  card={card}
                  onClick={() => handleCardClick(card.id)}
                  selected={Object.values(selectedCards).some(c => c?.id === card.id)}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Active Campaigns */}
        {currentPlayer.activeCampaigns.length > 0 && (
          <div className="mt-6">
            <h3 className="text-lg font-bold mb-4">Активные кампании</h3>
            <div className="space-y-3">
              {currentPlayer.activeCampaigns.map((campaign) => (
                <div
                  key={campaign.id}
                  className="bg-secondary p-4 rounded-lg border border-gray-700"
                >
                  <div className="flex justify-between items-center">
                    <div>
                      <div className="text-sm font-bold">
                        {campaign.cards.audience.name} → {campaign.cards.trigger.name} → {campaign.cards.narrative.name} → {campaign.cards.channel.name}
                      </div>
                      <div className="text-xs text-gray-400 mt-1">
                        Сила: {campaign.totalStrength} | Внимание: +{campaign.attentionGained}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm">⏱️ {campaign.turnsRemaining} раундов</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Controls */}
        <div className="mt-6 flex justify-end">
          <button
            onClick={nextPhase}
            className="bg-accent hover:bg-red-600 px-6 py-3 rounded-lg font-bold transition-colors"
          >
            Следующая фаза →
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;
