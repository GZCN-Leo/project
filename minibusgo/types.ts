export interface Route {
  id: string;
  number: string;
  color: 'green' | 'red' | 'blue' | 'yellow';
  destination: string;
  eta: number; // minutes
  seats: number | 'Full';
  distance: string;
}

export interface Station {
  id: string;
  name: string;
  location: string;
  distance: string;
  crowdLevel: 'Low' | 'Medium' | 'High';
  peopleCount: number;
}

export enum Tab {
  MAP = 'map',
  ROUTES = 'routes',
  ACCOUNT = 'account',
}

export interface Reward {
  id: string;
  title: string;
  points: number;
  image: string;
  type: 'voucher' | 'credit' | 'gift' | 'ticket';
  isAvailable: boolean;
}

export interface PointHistory {
  id: string;
  title: string;
  date: string;
  points: number;
  type: 'earn' | 'spend' | 'expire';
  icon: string;
}