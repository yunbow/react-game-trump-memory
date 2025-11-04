// カード関連の型定義
export type Suit = '♠' | '♥' | '♦' | '♣';

export type SuitClass = 'spades' | 'hearts' | 'diamonds' | 'clubs';

export type Rank = 'A' | '2' | '3' | '4' | '5' | '6' | '7' | '8' | '9' | '10' | 'J' | 'Q' | 'K';

export interface Card {
  suit: Suit;
  rank: Rank;
  suitClass: SuitClass;
  value: Rank;
  id: string;
  matched: boolean;
  flipped: boolean;
}

// ゲーム状態の型定義
export interface GameState {
  cards: Card[];
  flippedCards: number[];
  matchedPairs: number;
  gameStarted: boolean;
  startTime: number | null;
  canFlip: boolean;
}

export interface GameActions {
  flipCard: (index: number) => void;
  resetGame: () => void;
}
