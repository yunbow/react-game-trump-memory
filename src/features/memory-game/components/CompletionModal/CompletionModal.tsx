import React from 'react';
import { Button } from '../../../../components/Button';
import { Text } from '../../../../components/Text';
import styles from './CompletionModal.module.css';

interface CompletionModalProps {
  isVisible: boolean;
  finalTime: string;
  onPlayAgain: () => void;
}

export const CompletionModal: React.FC<CompletionModalProps> = ({
  isVisible,
  finalTime,
  onPlayAgain,
}) => {
  if (!isVisible) return null;

  return (
    <div className={`${styles.completionMessage} ${isVisible ? styles.show : ''}`}>
      <Text variant="completion-title">🎉 おめでとうございます！ 🎉</Text>
      <Text variant="completion-text">全てのペアを見つけました！</Text>
      <Text variant="completion-text">時間: {finalTime}</Text>
      <Button onClick={onPlayAgain} className={styles.playAgainButton}>
        もう一度プレイ
      </Button>
    </div>
  );
};