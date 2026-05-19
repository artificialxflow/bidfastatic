export interface Auction {
  id: string;
  title: string;
  image: string;
  currentBid: number;
  bidCount: number;
  endTime: Date;
  category: string;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  emoji: string;
}

export interface Stat {
  label: string;
  value: string;
  change: string;
  trend: 'up' | 'down';
}
