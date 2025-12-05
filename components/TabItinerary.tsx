import React, { useMemo } from 'react';
import { 
  Sun, Cloud, CloudRain, CloudSun, Snowflake, 
  Plane, Train, Bus, MapPin, Coffee, ShoppingBag, Landmark, Star, Trash2
} from 'lucide-react';
import { AppState, ItineraryItem, ItemType } from '../types';
import { WEATHER_DATA, START_DATE, DAYS_COUNT } from '../constants';

interface TabItineraryProps {
  state: AppState;
  setState: React.Dispatch<React.SetStateAction<AppState>>;
  onEditItem: (item: ItineraryItem) => void;
  onAddTransit: (prevItemIndex: number) => void;
  onDeleteTransit: (id: number) => void;
}

const WeekDays = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];

export const TabItinerary: React.FC<TabItineraryProps> = ({ 
  state, setState, onEditItem, onAddTransit, onDeleteTransit 
}) => {
  const { currentDay, itinerary } = state;

  const currentItems = useMemo(() => {
    return itinerary
      .filter(i => i.day === currentDay)
      .sort((a, b) => a.time.localeCompare(b.time)); // Always sort by time
  }, [itinerary, currentDay]);

  const weather = WEATHER_DATA[currentDay - 1] || WEATHER_DATA[0];

  const handleDayClick = (day: number) => {
    setState(prev => ({ ...prev, currentDay: day }));
  };

  const getWeatherIcon = (icon: string) => {
    switch(icon) {
      case 'sun': return <Sun className="text-yellow-400" size={24} />;
      case 'cloud': return <Cloud className="text-gray-400" size={24} />;
      case 'cloud-rain': return <CloudRain className="text-blue-400" size={24} />;
      case 'cloud-sun': return <CloudSun className="text-yellow-400" size={24} />;
      case 'snowflake': return <Snowflake className="text-blue-300" size={24} />;
      default: return <Sun className="text-yellow-400" size={24} />;
    }
  };

  const getTypeStyle = (type: ItemType) => {
    switch(type) {
      case 'sightseeing': return 'bg-orange-100 text-orange-700';
      case 'food': return 'bg-red-100 text-red-700';
      case 'shopping': return 'bg-purple-100 text-purple-700';
      case 'transport': return 'bg-blue-100 text-blue-700';
      case 'flight': return 'bg-sky-100 text-sky-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const getTypeLabel = (type: ItemType) => {
    const map: Record<string, string> = {
      'sightseeing': '景點', 'food': '吃飯', 'shopping': '購物',
      'transport': '交通', 'flight': '航班', 'other': '其他'
    };
    return map[type] || '其他';
  };

  const highlightKeywords = (text: string) => {
    if (!text) return null;
    const parts = text.split(/(必吃|必買|必點|預約)/g);
    return parts.map((part, i) => {
      if (['必吃', '必買', '必點', '預約'].includes(part)) {
        return <span key={i} className="font-bold text-red-500 bg-yellow-100 px-1 rounded mx-0.5">{part}</span>;
      }
      return part;
    });
  };

  return (
    <div className="pb-24">
      {/* Date Scroller */}
      <div className="flex overflow-x-auto hide-scrollbar gap-3 mb-6 pb-2 px-1">
        {Array.from({ length: DAYS_COUNT }).map((_, idx) => {
          const dayNum = idx + 1;
          const date = new Date(START_DATE);
          date.setDate(START_DATE.getDate() + idx);
          const isActive = currentDay === dayNum;
          
          return (
            <button
              key={dayNum}
              onClick={() => handleDayClick(dayNum)}
              className={`flex-shrink-0 w-16 h-20 rounded-2xl flex flex-col items-center justify-center border-2 transition-all duration-200 ${
                isActive 
                  ? 'bg-yellow-100 border-yellow-400 text-yellow-800 transform scale-105 shadow-md' 
                  : 'bg-white border-transparent text-gray-400 shadow-sm'
              }`}
            >
              <span className="text-xs font-bold">Day {dayNum}</span>
              <span className="text-xl font-bold">{date.getDate()}</span>
              <span className="text-[10px]">{WeekDays[date.getDay()]}</span>
            </button>
          );
        })}
      </div>

      {/* Weather Card */}
      <div className="bg-gradient-to-r from-blue-50 to-white rounded-2xl p-4 mb-4 flex items-center justify-between shadow-sm border border-blue-50">
        <div className="flex items-center gap-3">
          {getWeatherIcon(weather.icon)}
          <div>
            <p className="text-xs text-gray-500">東京千代田區</p>
            <p className="font-bold text-gray-700">{weather.desc}</p>
          </div>
        </div>
        <div className="text-right font-mono">
          <span className="text-red-500 font-bold text-lg">{weather.high}°</span>
          <span className="text-gray-300 mx-1">/</span>
          <span className="text-blue-500 font-bold text-lg">{weather.low}°</span>
        </div>
      </div>

      {/* Itinerary List */}
      <div className="space-y-4">
        {currentItems.length === 0 ? (
          <div className="text-center text-gray-300 mt-10 py-10">
            <div className="flex justify-center mb-3">
               <Star size={48} className="text-gray-200" />
            </div>
            <p>尚未安排行程</p>
            <p className="text-sm mt-2">點擊右下角 + 開始規劃</p>
          </div>
        ) : (
          currentItems.map((item, index) => {
            if (item.isTransit) {
              // Transit Card
              return (
                <div key={item.id} className="relative py-2 flex flex-col items-center group">
                  <div className="h-4 border-l-2 border-dashed border-gray-300 absolute -top-2 left-1/2 -translate-x-1/2"></div>
                  <div className="bg-blue-50 text-blue-600 px-4 py-1.5 rounded-full text-xs font-bold shadow-sm flex items-center gap-2 border border-blue-100 z-10">
                    {item.transitType === 'train' && <Train size={14} />}
                    {item.transitType === 'bus' && <Bus size={14} />}
                    {item.transitType === 'plane' && <Plane size={14} />}
                    <span>{item.transitTime} 分鐘</span>
                  </div>
                  <button 
                    onClick={() => onDeleteTransit(item.id)}
                    className="absolute right-4 top-1 text-red-300 p-2 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity"
                  >
                    <Trash2 size={16} />
                  </button>
                  <div className="h-4 border-l-2 border-dashed border-gray-300 absolute -bottom-2 left-1/2 -translate-x-1/2"></div>
                </div>
              );
            }

            // Normal Card
            return (
              <div key={item.id} className="relative">
                <div 
                  className="bg-white rounded-2xl p-4 shadow-sm border border-gray-50 active:scale-[0.98] transition-transform cursor-pointer"
                  onClick={() => onEditItem(item)}
                >
                  <div className="flex items-start gap-3">
                    <div className="font-mono text-lg font-bold text-gray-400 w-14 pt-0.5 text-right flex-shrink-0">
                      {item.time}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1.5 flex-wrap">
                        <span className={`text-[10px] px-2 py-0.5 rounded-md font-bold ${getTypeStyle(item.type)}`}>
                          {getTypeLabel(item.type)}
                        </span>
                        {item.cost > 0 && (
                          <span className="text-xs text-gray-400 font-mono">¥{item.cost.toLocaleString()}</span>
                        )}
                      </div>
                      <h3 className="font-bold text-gray-800 text-lg mb-1 leading-tight">{item.location}</h3>
                      {item.note && (
                        <div className="text-sm text-gray-500 bg-gray-50 p-2.5 rounded-xl mt-2 leading-relaxed">
                          {highlightKeywords(item.note)}
                        </div>
                      )}
                      {item.link && (
                        <a 
                          href={item.link} 
                          target="_blank" 
                          rel="noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="text-xs text-blue-500 mt-2 inline-flex items-center gap-1 font-bold bg-blue-50 px-2 py-1 rounded-lg hover:bg-blue-100"
                        >
                          <MapPin size={12} /> 地圖連結
                        </a>
                      )}
                    </div>
                  </div>
                </div>
                {/* Add Transit Button (Visible on Hover/Touch area) */}
                <div 
                  className="h-6 w-full flex items-center justify-center cursor-pointer mt-1 opacity-20 hover:opacity-100 transition-opacity"
                  onClick={() => onAddTransit(index)}
                >
                    <div className="w-6 h-6 rounded-full bg-blue-100 text-blue-500 flex items-center justify-center text-lg leading-none shadow-sm border border-blue-200">+</div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};