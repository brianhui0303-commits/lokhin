import { AppState } from './types';

export const START_DATE = new Date('2025-12-08');
export const DAYS_COUNT = 9;
export const HKD_RATE = 0.052; // 1 JPY = 0.052 HKD

export const INITIAL_STATE: AppState = {
  currentDay: 1,
  itinerary: [
    { 
      id: 1, 
      day: 1, 
      time: '14:00', 
      location: '成田機場抵達', 
      type: 'flight', 
      cost: 0, 
      note: 'T2 航廈', 
      link: '', 
      isTransit: false 
    },
    { 
      id: 2, 
      day: 1, 
      time: '16:00', 
      location: '飯店 Check-in', 
      type: 'other', 
      cost: 0, 
      note: '記得拿護照', 
      link: '', 
      isTransit: false 
    }
  ],
  shopping: [],
  todo: [
    { id: 1, text: '買旅遊保險', done: false },
    { id: 2, text: '換日幣', done: false }
  ],
  expenses: []
};

export const WEATHER_DATA = [
    { day: 1, high: 12, low: 5, desc: '晴朗', icon: 'sun' },
    { day: 2, high: 11, low: 4, desc: '多雲', icon: 'cloud' },
    { day: 3, high: 10, low: 3, desc: '有雨', icon: 'cloud-rain' },
    { day: 4, high: 13, low: 6, desc: '晴朗', icon: 'sun' },
    { day: 5, high: 12, low: 5, desc: '多雲', icon: 'cloud-sun' },
    { day: 6, high: 9, low: 2, desc: '寒冷', icon: 'snowflake' },
    { day: 7, high: 10, low: 3, desc: '晴朗', icon: 'sun' },
    { day: 8, high: 11, low: 4, desc: '多雲', icon: 'cloud' },
    { day: 9, high: 12, low: 5, desc: '晴朗', icon: 'sun' },
];