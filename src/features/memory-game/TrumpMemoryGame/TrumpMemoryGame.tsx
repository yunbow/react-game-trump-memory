import React, { useEffect } from 'react';
import { Text } from '../../../components/Text';
import { GameInfo } from '../components/GameInfo';
import { GameBoard } from '../components/GameBoard';
import { CompletionModal } from '../components/CompletionModal';
import { useMemoryGame } from '../useMemoryGame';
import { useTimer } from '../useTimer';
import styles from './TrumpMemoryGame.module.css';

export const TrumpMemoryGame: React.FC = () => {
  const {
    cards,
    matchedPairs,
    isGameComplete,
    flipCard,
    resetGame,
    initializeGame,
  } = useMemoryGame();

  const { time, startTimer, stopTimer, resetTimer } = useTimer();

  useEffect(() => {
    initializeGame();
  }, [initializeGame]);

  useEffect(() => {
    if (matchedPairs > 0 && !time.includes(':')) {
      startTimer();
    }
  }, [matchedPairs, startTimer, time]);

  useEffect(() => {
    if (isGameComplete) {
      stopTimer();
    }
  }, [isGameComplete, stopTimer]);

  const handleCardFlip = (index: number) => {
    if (matchedPairs === 0) {
      startTimer();
    }
    flipCard(index);
  };

  const handleReset = () => {
    resetGame();
    resetTimer();
  };

  return (
    <div className={styles.body}>
      <div className={styles.gameContainer}>
        <Text variant="title">トランプ_神経衰弱</Text>

        <GameInfo
          time={time}
          matchedPairs={matchedPairs}
          onReset={handleReset}
        />

        <GameBoard
          cards={cards}
          onCardFlip={handleCardFlip}
        />

        <CompletionModal
          isVisible={isGameComplete}
          finalTime={time}
          onPlayAgain={handleReset}
        />
      </div>
    </div>
  );
};