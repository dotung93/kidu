
export enum GameType {
  MATH = 'MATH',
  VIETNAMESE = 'VIETNAMESE',
  SPELLING = 'SPELLING',
  HOME = 'HOME'
}

export interface MathQuestion {
  id: string;
  type: 'counting' | 'addition' | 'logic' | 'comparison';
  content: string;
  image?: string;
  options: (string | number)[];
  answer: string | number;
  explanation: string;
}

export interface LetterInfo {
  char: string;
  word: string;
  image: string;
  audioText: string;
}

export interface SpellingLevel {
  id: string;
  word: string;
  image: string;
  missingIndices: number[];
  options: string[];
}
