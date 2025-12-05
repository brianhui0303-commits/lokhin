export type ItemType = 'sightseeing' | 'food' | 'shopping' | 'transport' | 'flight' | 'other';

export interface ItineraryItem {
  id: number;
  day: number;
  time: string;
  location: string;
  type: ItemType;
  cost: number;
  note: string;
  link: string;
  isTransit: boolean;
  transitType?: 'train' | 'bus' | 'walking' | 'taxi' | 'plane';
  transitTime?: string;
}

export interface ExpenseItem {
  id: number;
  day: number;
  name: string;
  cost: number;
  refId?: number; // Links to an itinerary item
}

export interface ShoppingItem {
  id: number;
  name: string;
  bought: boolean;
}

export interface TodoItem {
  id: number;
  text: string;
  done: boolean;
}

export interface AppState {
  currentDay: number;
  itinerary: ItineraryItem[];
  shopping: ShoppingItem[];
  todo: TodoItem[];
  expenses: ExpenseItem[];
}

export type TabType = 'itinerary' | 'budget' | 'map' | 'info';