import React from 'react';
import { Card } from '../Card';
import { Card as CardType } from '../../types';
import styles from './GameBoard.module.css';

interface GameBoardProps {
  cards: CardType[];
  onCardFlip: (index: number) => void;
}

export const GameBoard: React.FC<GameBoardProps> = ({ cards, onCardFlip }) => {
  return (
    <div className={styles.gameBoard}>
      {cards.map((card, index) => (
        <Card
          key={card.id}
          card={card}
          index={index}
          onFlip={onCardFlip}
        />
      ))}
    </div>
  );
};