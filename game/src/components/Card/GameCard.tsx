import React from 'react';
import type { Card } from '../../types';
import { CardType } from '../../types';
import { motion } from 'framer-motion';

interface GameCardProps {
  card: Card;
  onClick?: () => void;
  selected?: boolean;
  disabled?: boolean;
  showCost?: boolean;
}

const CARD_TYPE_COLORS: Record<CardType, string> = {
  [CardType.AUDIENCE]: 'bg-gradient-to-br from-blue-500 to-blue-700',
  [CardType.TRIGGER]: 'bg-gradient-to-br from-red-500 to-red-700',
  [CardType.NARRATIVE]: 'bg-gradient-to-br from-green-500 to-green-700',
  [CardType.CHANNEL]: 'bg-gradient-to-br from-yellow-500 to-yellow-700'
};

const CARD_TYPE_LABELS: Record<CardType, string> = {
  [CardType.AUDIENCE]: 'АУДИТОРИЯ',
  [CardType.TRIGGER]: 'ТРИГГЕР',
  [CardType.NARRATIVE]: 'НАРРАТИВ',
  [CardType.CHANNEL]: 'КАНАЛ'
};

const CARD_TYPE_ICONS: Record<CardType, string> = {
  [CardType.AUDIENCE]: '👥',
  [CardType.TRIGGER]: '⚡',
  [CardType.NARRATIVE]: '📖',
  [CardType.CHANNEL]: '📢'
};

export const GameCard: React.FC<GameCardProps> = ({
  card,
  onClick,
  selected = false,
  disabled = false,
  showCost = true
}) => {
  const cardColor = CARD_TYPE_COLORS[card.type];
  const label = CARD_TYPE_LABELS[card.type];
  const icon = CARD_TYPE_ICONS[card.type];

  // Определяем какие параметры показывать для каждого типа карты
  const renderStats = () => {
    switch (card.type) {
      case CardType.AUDIENCE:
        return (
          <>
            {card.size && (
              <div className="flex items-center justify-between text-xs">
                <span className="text-gray-400">Размер:</span>
                <div className="flex items-center">
                  <div className="w-16 bg-gray-700 rounded-full h-1.5 mr-2">
                    <div
                      className="bg-blue-400 h-1.5 rounded-full"
                      style={{ width: `${(card.size / 10) * 100}%` }}
                    ></div>
                  </div>
                  <span>{card.size}</span>
                </div>
              </div>
            )}
            {card.engagement && (
              <div className="flex items-center justify-between text-xs">
                <span className="text-gray-400">Вовлечение:</span>
                <div className="flex items-center">
                  <div className="w-16 bg-gray-700 rounded-full h-1.5 mr-2">
                    <div
                      className="bg-blue-400 h-1.5 rounded-full"
                      style={{ width: `${(card.engagement / 10) * 100}%` }}
                    ></div>
                  </div>
                  <span>{card.engagement}</span>
                </div>
              </div>
            )}
          </>
        );

      case CardType.TRIGGER:
        return (
          <>
            {card.strength && (
              <div className="flex items-center justify-between text-xs">
                <span className="text-gray-400">Сила:</span>
                <div className="flex items-center">
                  <div className="w-16 bg-gray-700 rounded-full h-1.5 mr-2">
                    <div
                      className="bg-red-400 h-1.5 rounded-full"
                      style={{ width: `${(card.strength / 10) * 100}%` }}
                    ></div>
                  </div>
                  <span>{card.strength}</span>
                </div>
              </div>
            )}
            {card.speed && (
              <div className="flex items-center justify-between text-xs">
                <span className="text-gray-400">Скорость:</span>
                <div className="flex items-center">
                  <div className="w-16 bg-gray-700 rounded-full h-1.5 mr-2">
                    <div
                      className="bg-red-400 h-1.5 rounded-full"
                      style={{ width: `${(card.speed / 10) * 100}%` }}
                    ></div>
                  </div>
                  <span>{card.speed}</span>
                </div>
              </div>
            )}
          </>
        );

      case CardType.NARRATIVE:
        return (
          <>
            {card.strength && (
              <div className="flex items-center justify-between text-xs">
                <span className="text-gray-400">Сила:</span>
                <div className="flex items-center">
                  <div className="w-16 bg-gray-700 rounded-full h-1.5 mr-2">
                    <div
                      className="bg-green-400 h-1.5 rounded-full"
                      style={{ width: `${(card.strength / 10) * 100}%` }}
                    ></div>
                  </div>
                  <span>{card.strength}</span>
                </div>
              </div>
            )}
            {card.durability && (
              <div className="flex items-center justify-between text-xs">
                <span className="text-gray-400">Долговечность:</span>
                <div className="flex items-center">
                  <div className="w-16 bg-gray-700 rounded-full h-1.5 mr-2">
                    <div
                      className="bg-green-400 h-1.5 rounded-full"
                      style={{ width: `${(card.durability / 10) * 100}%` }}
                    ></div>
                  </div>
                  <span>{card.durability}</span>
                </div>
              </div>
            )}
            {card.verifiability !== undefined && (
              <div className="flex items-center justify-between text-xs">
                <span className="text-gray-400">Верифицируемость:</span>
                <div className="flex items-center">
                  <div className="w-16 bg-gray-700 rounded-full h-1.5 mr-2">
                    <div
                      className="bg-green-400 h-1.5 rounded-full"
                      style={{ width: `${(card.verifiability / 10) * 100}%` }}
                    ></div>
                  </div>
                  <span>{card.verifiability}</span>
                </div>
              </div>
            )}
          </>
        );

      case CardType.CHANNEL:
        return (
          <>
            {card.virality && (
              <div className="flex items-center justify-between text-xs">
                <span className="text-gray-400">Вирусность:</span>
                <div className="flex items-center">
                  <div className="w-16 bg-gray-700 rounded-full h-1.5 mr-2">
                    <div
                      className="bg-yellow-400 h-1.5 rounded-full"
                      style={{ width: `${(card.virality / 10) * 100}%` }}
                    ></div>
                  </div>
                  <span>{card.virality}</span>
                </div>
              </div>
            )}
          </>
        );

      default:
        return null;
    }
  };

  return (
    <motion.div
      whileHover={!disabled ? { scale: 1.05, y: -5 } : {}}
      whileTap={!disabled ? { scale: 0.95 } : {}}
      className={`
        relative w-48 rounded-lg overflow-hidden shadow-lg cursor-pointer
        transition-all duration-200 border-2
        ${selected ? 'border-yellow-400 shadow-yellow-400/50' : 'border-transparent'}
        ${disabled ? 'opacity-50 cursor-not-allowed' : 'hover:shadow-xl'}
      `}
      onClick={!disabled ? onClick : undefined}
    >
      {/* Header */}
      <div className={`${cardColor} p-3 flex justify-between items-center`}>
        <div className="flex items-center space-x-2">
          <span className="text-2xl">{icon}</span>
          <span className="text-xs font-bold text-white uppercase tracking-wider">
            {label}
          </span>
        </div>
        {showCost && (
          <div className="flex space-x-1 text-xs bg-black/30 px-2 py-1 rounded">
            <span title="Бюджет">💰{card.cost.budget}</span>
            <span title="Время">⏰{card.cost.time}</span>
            {card.cost.trust > 0 && <span title="Доверие">🎭{card.cost.trust}</span>}
          </div>
        )}
      </div>

      {/* Body */}
      <div className="bg-gray-800 p-3 space-y-2">
        {/* Name */}
        <h3 className="text-white font-bold text-sm leading-tight">
          {card.name}
        </h3>

        {/* Description */}
        <p className="text-gray-300 text-xs leading-snug line-clamp-2">
          {card.description}
        </p>

        {/* Stats */}
        <div className="space-y-1 pt-2 border-t border-gray-700">
          {renderStats()}
        </div>

        {/* Effect */}
        {card.effect && (
          <div className="mt-2 p-2 bg-gray-900/50 rounded text-xs text-gray-400 border-l-2 border-accent">
            <span className="font-semibold text-accent">Эффект: </span>
            {card.effect}
          </div>
        )}

        {/* Special Ability */}
        {card.specialAbility && (
          <div className="mt-2 p-2 bg-purple-900/30 rounded text-xs text-purple-300 border-l-2 border-purple-500">
            <span className="font-semibold">⭐ </span>
            {card.specialAbility}
          </div>
        )}

        {/* Ethical Cost Warning */}
        {card.ethicalCost && card.ethicalCost >= 5 && (
          <div className="mt-2 p-2 bg-red-900/30 rounded text-xs text-red-300 border-l-2 border-red-500">
            <span className="font-semibold">⚠️ </span>
            Высокая этическая цена
          </div>
        )}
      </div>

      {/* Selection indicator */}
      {selected && (
        <div className="absolute top-2 right-2 w-6 h-6 bg-yellow-400 rounded-full flex items-center justify-center">
          <span className="text-sm">✓</span>
        </div>
      )}
    </motion.div>
  );
};
