import React from 'react';
import { Button } from '../../../../components/Button';
import { Text } from '../../../../components/Text';
import { GAME_CONFIG } from '../../../../Config';
import styles from './GameInfo.module.css';

interface GameInfoProps {
  time: string;
  matchedPairs: number;
  onReset: () => void;
}

export const GameInfo: React.FC<GameInfoProps> = ({ time, matchedPairs, onReset }) => {
  return (
    <div className={styles.gameInfo}>
      <Text variant="timer">時間: {time}</Text>
      <Button onClick={onReset}>リセット</Button>
      <Text variant="matches">ペア: {matchedPairs}/{GAME_CONFIG.TOTAL_PAIRS}</Text>
    </div>
  );
};