import React from 'react';
import { Card as CardType } from '../../types';
import styles from './Card.module.css';

interface CardProps {
  card: CardType;
  index: number;
  onFlip: (index: number) => void;
}

export const Card: React.FC<CardProps> = ({ card, index, onFlip }) => {
  const handleClick = () => {
    onFlip(index);
  };

  const cardClasses = [
    styles.card,
    card.flipped ? styles.flipped : '',
    card.matched ? styles.matched : ''
  ].filter(Boolean).join(' ');

  return (
    <div
      className={cardClasses}
      onClick={handleClick}
    >
      <div className={styles.cardInner}>
        <div className={styles.cardBack}>⭐</div>
        <div className={`${styles.cardFront} ${styles[card.suitClass]}`}>
          {card.suit}{card.rank}
        </div>
      </div>
    </div>
  );
};