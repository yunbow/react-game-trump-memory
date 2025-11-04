import { useState, useCallback } from 'react';
import { Card, Suit, SuitClass, Rank } from './types';
import { GAME_CONFIG } from '../../Config';

export const useMemoryGame = () => {
  const [cards, setCards] = useState<Card[]>([]);
  const [flippedCards, setFlippedCards] = useState<number[]>([]);
  const [matchedPairs, setMatchedPairs] = useState(0);
  const [canFlip, setCanFlip] = useState(true);

  const createCards = useCallback((): Card[] => {
    const suits: Suit[] = ['♠', '♥', '♦', '♣'];
    const suitClasses: SuitClass[] = ['spades', 'hearts', 'diamonds', 'clubs'];
    const ranks: Rank[] = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'];

    const newCards: Card[] = [];

    for (let i = 0; i < suits.length; i++) {
      for (let j = 0; j < ranks.length; j++) {
        newCards.push({
          suit: suits[i],
          rank: ranks[j],
          suitClass: suitClasses[i],
          value: ranks[j],
          id: `${suits[i]}-${ranks[j]}`,
          matched: false,
          flipped: false
        });
      }
    }

    return newCards;
  }, []);

  const shuffleCards = useCallback((cardArray: Card[]): Card[] => {
    const shuffled = [...cardArray];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
  }, []);

  const initializeGame = useCallback(() => {
    const newCards = createCards();
    const shuffledCards = shuffleCards(newCards);
    setCards(shuffledCards);
    setFlippedCards([]);
    setMatchedPairs(0);
    setCanFlip(true);
  }, [createCards, shuffleCards]);

  const flipCard = useCallback((index: number) => {
    if (!canFlip || cards[index]?.flipped || cards[index]?.matched) {
      return;
    }

    setCards(prev =>
      prev.map((card, i) =>
        i === index ? { ...card, flipped: true } : card
      )
    );

    setFlippedCards(prev => {
      const newFlipped = [...prev, index];

      if (newFlipped.length === 2) {
        setCanFlip(false);
        setTimeout(() => checkMatch(newFlipped), GAME_CONFIG.FLIP_DELAY);
      }

      return newFlipped;
    });
  }, [canFlip, cards]);

  const checkMatch = useCallback((flippedIndexes: number[]) => {
    const [firstIndex, secondIndex] = flippedIndexes;
    const firstCard = cards[firstIndex];
    const secondCard = cards[secondIndex];

    if (firstCard && secondCard && firstCard.rank === secondCard.rank) {
      setCards(prev =>
        prev.map((card, i) =>
          i === firstIndex || i === secondIndex
            ? { ...card, matched: true }
            : card
        )
      );

      setMatchedPairs(prev => prev + 1);
    } else {
      setTimeout(() => {
        setCards(prev =>
          prev.map((card, i) =>
            i === firstIndex || i === secondIndex
              ? { ...card, flipped: false }
              : card
          )
        );
      }, GAME_CONFIG.MATCH_DELAY);
    }

    setFlippedCards([]);
    setCanFlip(true);
  }, [cards]);

  const resetGame = useCallback(() => {
    initializeGame();
  }, [initializeGame]);

  const isGameComplete = matchedPairs === GAME_CONFIG.TOTAL_PAIRS;

  return {
    cards,
    flippedCards,
    matchedPairs,
    canFlip,
    isGameComplete,
    flipCard,
    resetGame,
    initializeGame,
  };
};