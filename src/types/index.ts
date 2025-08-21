export interface FineRecord {
  date: string;
  gotFine: boolean;
  amount?: number;
  timestamp: number;
}

export interface AppState {
  records: FineRecord[];
  totalFines: number;
  totalAmount: number;
}

export interface FunnyTagline {
  text: string;
  emoji: string;
}
