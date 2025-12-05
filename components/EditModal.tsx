import React, { useState, useEffect } from 'react';
import { X, Trash2, Save } from 'lucide-react';
import { ItineraryItem, ItemType } from '../types';

interface EditModalProps {
  isOpen: boolean;
  onClose: () => void;
  item: ItineraryItem | null;
  currentDay: number;
  onSave: (item: Partial<ItineraryItem>) => void;
  onDelete: (id: number) => void;
}

const TYPES: { type: ItemType; label: string; colorClass: string }[] = [
  { type: 'sightseeing', label: '景點', colorClass: 'bg-orange-50 text-orange-700 border-orange-200' },
  { type: 'food', label: '吃飯', colorClass: 'bg-red-50 text-red-700 border-red-200' },
  { type: 'shopping', label: '購物', colorClass: 'bg-purple-50 text-purple-700 border-purple-200' },
  { type: 'transport', label: '交通', colorClass: 'bg-blue-50 text-blue-700 border-blue-200' },
  { type: 'flight', label: '航班', colorClass: 'bg-sky-50 text-sky-700 border-sky-200' },
  { type: 'other', label: '其他', colorClass: 'bg-gray-50 text-gray-700 border-gray-200' },
];

export const EditModal: React.FC<EditModalProps> = ({ isOpen, onClose, item, currentDay, onSave, onDelete }) => {
  const [formData, setFormData] = useState<Partial<ItineraryItem>>({
    type: 'other',
    time: '10:00',
    location: '',
    cost: 0,
    link: '',
    note: ''
  });

  useEffect(() => {
    if (isOpen) {
      if (item) {
        setFormData({ ...item });
      } else {
        setFormData({
          type: 'other',
          time: '10:00',
          location: '',
          cost: 0,
          link: '',
          note: '',
          day: currentDay
        });
      }
    }
  }, [isOpen, item, currentDay]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-end sm:items-center justify-center backdrop-blur-sm">
      <div className="bg-white w-full sm:w-96 rounded-t-3xl sm:rounded-2xl p-6 shadow-2xl h-[85vh] overflow-y-auto animate-in slide-in-from-bottom duration-300">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-xl font-bold text-gray-700">{item ? '編輯行程' : '新增行程'}</h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 bg-gray-100 p-2 rounded-full">
            <X size={20} />
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-xs font-bold text-gray-400 mb-2 uppercase tracking-wide">類別</label>
            <div className="grid grid-cols-3 gap-2">
              {TYPES.map((t) => (
                <button
                  key={t.type}
                  type="button"
                  onClick={() => setFormData({ ...formData, type: t.type })}
                  className={`p-3 rounded-xl border text-sm font-bold transition-all ${
                    formData.type === t.type 
                      ? `${t.colorClass} ring-2 ring-offset-1 ring-opacity-50` 
                      : 'border-gray-100 text-gray-500 hover:bg-gray-50'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex gap-3">
            <div className="w-1/3">
              <label className="block text-xs font-bold text-gray-400 mb-2">時間</label>
              <input 
                type="time" 
                required
                value={formData.time}
                onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                className="w-full p-4 bg-gray-50 rounded-xl border-transparent focus:bg-white focus:ring-2 focus:ring-yellow-200 outline-none transition-all font-mono text-center"
              />
            </div>
            <div className="w-2/3">
              <label className="block text-xs font-bold text-gray-400 mb-2">地點名稱</label>
              <input 
                type="text" 
                required
                placeholder="例如: 淺草寺"
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                className="w-full p-4 bg-gray-50 rounded-xl border-transparent focus:bg-white focus:ring-2 focus:ring-yellow-200 outline-none transition-all font-bold text-gray-700"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-400 mb-2">預計花費 (JPY)</label>
            <input 
              type="number" 
              placeholder="0"
              value={formData.cost || ''}
              onChange={(e) => setFormData({ ...formData, cost: parseInt(e.target.value) || 0 })}
              className="w-full p-4 bg-gray-50 rounded-xl border-transparent focus:bg-white focus:ring-2 focus:ring-yellow-200 outline-none transition-all font-mono"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-400 mb-2">地圖連結/網址</label>
            <input 
              type="url" 
              placeholder="https://..."
              value={formData.link}
              onChange={(e) => setFormData({ ...formData, link: e.target.value })}
              className="w-full p-4 bg-gray-50 rounded-xl border-transparent focus:bg-white focus:ring-2 focus:ring-yellow-200 outline-none transition-all text-sm text-blue-500"
            />
          </div>

          {formData.type === 'sightseeing' && (
             <div className="animate-in fade-in zoom-in duration-300">
               <label className="block text-xs font-bold text-orange-400 mb-2">✨ 景點筆記 (必吃/必買)</label>
               <textarea 
                 rows={3} 
                 placeholder="攻略、預約代號..."
                 value={formData.note}
                 onChange={(e) => setFormData({ ...formData, note: e.target.value })}
                 className="w-full p-4 bg-orange-50 rounded-xl border-transparent focus:bg-white focus:ring-2 focus:ring-orange-200 outline-none transition-all text-sm"
               ></textarea>
             </div>
          )}
          
          <div className="pt-4 flex gap-3 pb-8">
            {item && (
              <button 
                type="button" 
                onClick={() => onDelete(item.id)} 
                className="flex-none w-14 bg-red-50 text-red-400 rounded-xl flex items-center justify-center hover:bg-red-100 transition-colors"
              >
                <Trash2 size={24} />
              </button>
            )}
            <button 
              type="submit" 
              className="flex-1 py-4 rounded-xl font-bold text-white bg-yellow-400 hover:bg-yellow-500 shadow-lg shadow-yellow-100 flex items-center justify-center gap-2 active:scale-95 transition-transform"
            >
              <Save size={20} />
              儲存行程
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};