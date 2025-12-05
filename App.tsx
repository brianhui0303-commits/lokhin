import React, { useState, useEffect } from 'react';
import { 
  Map, CalendarDays, Wallet, Info, Plus, ShoppingCart, ListChecks, ArrowUp, Clock
} from 'lucide-react';

import { AppState, ItineraryItem, TabType } from './types';
import { INITIAL_STATE } from './constants';
import { TabItinerary } from './components/TabItinerary';
import { TabBudget } from './components/TabBudget';
import { TabMap } from './components/TabMap';
import { TabInfo } from './components/TabInfo';
import { EditModal } from './components/EditModal';
import { ShoppingModal, TodoModal } from './components/ListModals';

// Transit Modal Component (Inline for simplicity as it's small)
const TransitModal = ({ isOpen, onClose, onSave }: { isOpen: boolean, onClose: () => void, onSave: (type: any, time: string) => void }) => {
  const [type, setType] = useState<'train' | 'bus' | 'walking' | 'taxi' | 'plane'>('train');
  const [time, setTime] = useState('');
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center backdrop-blur-sm">
      <div className="bg-white w-80 rounded-2xl p-6 shadow-2xl animate-in zoom-in duration-200">
        <h3 className="text-lg font-bold text-gray-700 mb-4">加入移動時間</h3>
        <div className="grid grid-cols-5 gap-2 mb-4">
          {['train', 'bus', 'walking', 'taxi', 'plane'].map((t) => (
             <button key={t} onClick={() => setType(t as any)} className={`p-2 border rounded flex flex-col items-center ${type === t ? 'bg-blue-100 border-blue-500' : 'bg-gray-50'}`}>
               <span className="text-[10px] capitalize">{t}</span>
             </button>
          ))}
        </div>
        <input type="number" value={time} onChange={e => setTime(e.target.value)} placeholder="需時 (分鐘)" className="w-full p-3 border rounded-xl bg-gray-50 mb-4 outline-none focus:ring-2 focus:ring-blue-200" />
        <div className="flex gap-2">
           <button onClick={onClose} className="flex-1 py-2 text-gray-400">取消</button>
           <button onClick={() => { if(time) onSave(type, time); }} className="flex-1 py-2 bg-blue-500 text-white rounded-xl font-bold shadow-md">加入</button>
        </div>
      </div>
    </div>
  );
};

export default function App() {
  const [state, setState] = useState<AppState>(INITIAL_STATE);
  const [activeTab, setActiveTab] = useState<TabType>('itinerary');
  
  // Modals state
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<ItineraryItem | null>(null);
  
  const [isShoppingModalOpen, setIsShoppingModalOpen] = useState(false);
  const [isTodoModalOpen, setIsTodoModalOpen] = useState(false);
  
  const [isTransitModalOpen, setIsTransitModalOpen] = useState(false);
  const [transitInsertIndex, setTransitInsertIndex] = useState(-1);

  // Load data
  useEffect(() => {
    const saved = localStorage.getItem('tokyoTripData');
    if (saved) {
      try {
        setState(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to load data", e);
      }
    }
  }, []);

  // Save data
  useEffect(() => {
    localStorage.setItem('tokyoTripData', JSON.stringify(state));
  }, [state]);

  // Actions
  const handleEditItem = (item: ItineraryItem) => {
    setEditingItem(item);
    setIsEditModalOpen(true);
  };

  const handleNewItem = () => {
    setEditingItem(null);
    setIsEditModalOpen(true);
  };

  const handleSaveItem = (itemData: Partial<ItineraryItem>) => {
    if (editingItem) {
      // Update
      setState(prev => {
        const updatedItinerary = prev.itinerary.map(i => i.id === editingItem.id ? { ...i, ...itemData } : i);
        // Sync expense
        let updatedExpenses = prev.expenses;
        if (itemData.cost !== undefined && itemData.cost > 0) {
            const existingExpIndex = prev.expenses.findIndex(e => e.refId === editingItem.id);
            if (existingExpIndex >= 0) {
                updatedExpenses = prev.expenses.map((e, idx) => idx === existingExpIndex ? { ...e, cost: itemData.cost!, name: itemData.location || e.name } : e);
            } else {
                updatedExpenses = [...prev.expenses, { id: Date.now(), name: itemData.location || 'Unknown', cost: itemData.cost!, day: editingItem.day, refId: editingItem.id }];
            }
        }
        return { ...prev, itinerary: updatedItinerary, expenses: updatedExpenses };
      });
    } else {
      // Create
      const newItem: ItineraryItem = {
        id: Date.now(),
        day: state.currentDay,
        time: itemData.time || '10:00',
        location: itemData.location || 'New Item',
        type: itemData.type || 'other',
        cost: itemData.cost || 0,
        note: itemData.note || '',
        link: itemData.link || '',
        isTransit: false,
        ...itemData
      } as ItineraryItem;

      setState(prev => {
         const newExpenses = [...prev.expenses];
         if (newItem.cost > 0) {
             newExpenses.push({ id: Date.now(), name: newItem.location, cost: newItem.cost, day: newItem.day, refId: newItem.id });
         }
         return {
             ...prev,
             itinerary: [...prev.itinerary, newItem],
             expenses: newExpenses
         };
      });
    }
  };

  const handleDeleteItem = (id: number) => {
    setState(prev => ({
      ...prev,
      itinerary: prev.itinerary.filter(i => i.id !== id),
      expenses: prev.expenses.filter(e => e.refId !== id)
    }));
    setIsEditModalOpen(false);
  };

  // Transit
  const openTransitModal = (index: number) => {
    setTransitInsertIndex(index);
    setIsTransitModalOpen(true);
  };

  const handleAddTransit = (type: any, minutes: string) => {
    const dayItems = state.itinerary
        .filter(i => i.day === state.currentDay)
        .sort((a, b) => a.time.localeCompare(b.time));
        
    const prevItem = dayItems[transitInsertIndex];
    
    // We hack the time to keep it sorted after the previous item. 
    // In a real app we might use a separate 'order' field.
    // Here we use the same time string, relying on stable sort or adding a second.
    // For simplicity, let's just use prevItem.time.
    
    const newItem: ItineraryItem = {
        id: Date.now(),
        day: state.currentDay,
        time: prevItem ? prevItem.time : '00:00',
        location: 'Transit',
        type: 'transport',
        cost: 0,
        note: '',
        link: '',
        isTransit: true,
        transitType: type,
        transitTime: minutes
    };

    setState(prev => ({
        ...prev,
        itinerary: [...prev.itinerary, newItem]
    }));
    setIsTransitModalOpen(false);
  };

  const handleDeleteTransit = (id: number) => {
      setState(prev => ({
          ...prev,
          itinerary: prev.itinerary.filter(i => i.id !== id)
      }));
  };

  // Next Stop Logic
  const getNextStop = () => {
      // Simplistic: Last item of current day
      const dayItems = state.itinerary.filter(i => i.day === state.currentDay && !i.isTransit).sort((a,b) => a.time.localeCompare(b.time));
      if (dayItems.length > 0) {
          const last = dayItems[dayItems.length - 1]; // Just showing last for now as per logic in prompt
          return `下一站: ${last.location} (${last.time})`;
      }
      return "今日辛苦你啦！快啲去休息啦！😴";
  };

  return (
    <div className="h-full flex flex-col bg-[#fcfaf2]">
      {/* Sticky Header */}
      <div className="sticky top-0 z-30 bg-[#fcfaf2]/95 backdrop-blur-sm shadow-sm pt-safe pb-2 px-4 transition-all">
        <div className="flex justify-between items-center mb-4 mt-2">
          <h1 className="text-2xl font-bold tracking-widest text-gray-700 flex items-center gap-2">
            東京遊行 
            <span className="animate-bounce">🦖</span>
          </h1>
          <div className="flex gap-3">
             <button onClick={() => setIsShoppingModalOpen(true)} className="text-gray-400 hover:text-yellow-600 transition active:scale-95">
                <ShoppingCart size={24} />
            </button>
             <button onClick={() => setIsTodoModalOpen(true)} className="text-gray-400 hover:text-green-600 transition active:scale-95">
                <ListChecks size={24} />
            </button>
          </div>
        </div>

        {/* Tab Nav */}
        <div className="flex justify-around mb-2 px-1">
            {[
                { id: 'itinerary', label: '行程', icon: <CalendarDays size={20} /> },
                { id: 'budget', label: '記帳', icon: <Wallet size={20} /> },
                { id: 'map', label: '地圖', icon: <Map size={20} /> },
                { id: 'info', label: '資訊', icon: <Info size={20} /> }
            ].map((tab) => (
                <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as TabType)}
                    className={`
                        w-[4.5rem] h-[4.5rem] rounded-full flex flex-col items-center justify-center gap-1
                        transition-all duration-300 relative border-2
                        ${activeTab === tab.id 
                            ? 'bg-white border-yellow-400 text-yellow-600 shadow-md translate-y-1' 
                            : 'bg-white border-white text-gray-400 shadow-sm'}
                    `}
                >
                    <div className="mb-0.5">{tab.icon}</div>
                    <span className="text-xs font-bold">{tab.label}</span>
                </button>
            ))}
        </div>
      </div>

      {/* Content Area */}
      <div className="flex-1 overflow-y-auto px-4 pt-2 hide-scrollbar pb-safe">
          {activeTab === 'itinerary' && (
              <TabItinerary 
                state={state} 
                setState={setState} 
                onEditItem={handleEditItem} 
                onAddTransit={openTransitModal} 
                onDeleteTransit={handleDeleteTransit}
              />
          )}
          {activeTab === 'budget' && <TabBudget state={state} setState={setState} />}
          {activeTab === 'map' && <TabMap />}
          {activeTab === 'info' && <TabInfo />}
      </div>

      {/* Floating Action Button */}
      <button 
        onClick={handleNewItem}
        className="fixed bottom-[6.5rem] right-5 w-14 h-14 bg-yellow-400 text-white rounded-full flex items-center justify-center shadow-xl z-40 active:scale-90 transition-transform"
        style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
      >
        <Plus size={28} strokeWidth={3} />
      </button>

      {/* Bottom Toast */}
      <div className="fixed bottom-5 left-4 right-4 bg-white/95 backdrop-blur-md rounded-3xl p-3 shadow-lg border border-yellow-100 z-30 flex items-center animate-in slide-in-from-bottom duration-500 mb-safe">
         <div className="bg-yellow-100 w-10 h-10 rounded-full flex items-center justify-center mr-3 flex-shrink-0 text-yellow-600">
            <Clock size={20} />
         </div>
         <div className="flex-1 min-w-0">
            <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wide">Next Stop</p>
            <p className="font-bold text-gray-800 text-sm truncate">{getNextStop()}</p>
         </div>
      </div>

      {/* Modals */}
      <EditModal 
        isOpen={isEditModalOpen} 
        onClose={() => setIsEditModalOpen(false)} 
        item={editingItem} 
        currentDay={state.currentDay}
        onSave={handleSaveItem}
        onDelete={handleDeleteItem}
      />
      <ShoppingModal 
        isOpen={isShoppingModalOpen} 
        onClose={() => setIsShoppingModalOpen(false)} 
        items={state.shopping} 
        onAdd={(text) => setState(prev => ({ ...prev, shopping: [...prev.shopping, { id: Date.now(), name: text, bought: false }] }))} 
        onToggle={(id) => setState(prev => ({ ...prev, shopping: prev.shopping.map(i => i.id === id ? { ...i, bought: !i.bought } : i) }))}
      />
      <TodoModal 
        isOpen={isTodoModalOpen} 
        onClose={() => setIsTodoModalOpen(false)} 
        items={state.todo} 
        onAdd={(text) => setState(prev => ({ ...prev, todo: [...prev.todo, { id: Date.now(), text, done: false }] }))} 
        onToggle={(id) => setState(prev => ({ ...prev, todo: prev.todo.map(i => i.id === id ? { ...i, done: !i.done } : i) }))}
      />
      <TransitModal 
        isOpen={isTransitModalOpen} 
        onClose={() => setIsTransitModalOpen(false)} 
        onSave={handleAddTransit} 
      />
    </div>
  );
}