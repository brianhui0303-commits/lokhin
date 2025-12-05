import React, { useState } from 'react';
import { X, CheckSquare, Square, ShoppingBag, ListTodo, Plus } from 'lucide-react';
import { ShoppingItem, TodoItem } from '../types';

interface ListModalProps<T> {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  items: T[];
  onAdd: (text: string) => void;
  onToggle: (id: number) => void;
  colorClass: string;
  icon: React.ReactNode;
  itemTextKey: keyof T;
  itemDoneKey: keyof T;
}

const ListModal = <T extends { id: number }>({ 
  isOpen, onClose, title, items, onAdd, onToggle, colorClass, icon, itemTextKey, itemDoneKey 
}: ListModalProps<T>) => {
  const [inputVal, setInputVal] = useState('');

  if (!isOpen) return null;

  const handleAdd = () => {
    if (inputVal.trim()) {
      onAdd(inputVal);
      setInputVal('');
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-end sm:items-center justify-center backdrop-blur-sm">
      <div className="bg-white w-full sm:w-96 rounded-t-3xl sm:rounded-2xl p-6 h-[80vh] flex flex-col animate-in slide-in-from-bottom duration-300">
        <div className="flex justify-between items-center mb-4">
          <h3 className={`text-xl font-bold flex items-center gap-2 ${colorClass}`}>
            {icon} {title}
          </h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 bg-gray-100 p-2 rounded-full">
            <X size={20} />
          </button>
        </div>
        
        <div className="flex gap-2 mb-6">
          <input 
            type="text" 
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleAdd()}
            placeholder="輸入項目..." 
            className="flex-1 p-3 border border-gray-200 rounded-xl bg-gray-50 outline-none focus:ring-2 focus:ring-opacity-50 focus:ring-current"
            style={{ color: 'inherit' }}
          />
          <button 
            onClick={handleAdd}
            className={`px-4 rounded-xl font-bold text-white shadow-md active:scale-95 transition-transform bg-current`}
          >
            <Plus size={24} />
          </button>
        </div>

        <ul className="flex-1 overflow-y-auto space-y-2 pb-8">
          {items.map((item) => {
            const isDone = item[itemDoneKey] as boolean;
            const text = item[itemTextKey] as string;
            return (
              <li key={item.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl border border-gray-100">
                <span className={`font-medium ${isDone ? 'line-through text-gray-400' : 'text-gray-700'}`}>{text}</span>
                <button onClick={() => onToggle(item.id)} className={`${isDone ? 'text-gray-400' : 'text-gray-400 hover:text-gray-600'}`}>
                   {isDone ? <CheckSquare size={24} /> : <Square size={24} />}
                </button>
              </li>
            );
          })}
          {items.length === 0 && (
             <div className="text-center text-gray-300 mt-10">
                <p>暫無項目</p>
             </div>
          )}
        </ul>
      </div>
    </div>
  );
};

export const ShoppingModal: React.FC<{
  isOpen: boolean; onClose: () => void; items: ShoppingItem[]; onAdd: (t: string) => void; onToggle: (id: number) => void;
}> = (props) => (
  <ListModal {...props} title="購物清單" colorClass="text-purple-600" icon={<ShoppingBag />} itemTextKey="name" itemDoneKey="bought" />
);

export const TodoModal: React.FC<{
  isOpen: boolean; onClose: () => void; items: TodoItem[]; onAdd: (t: string) => void; onToggle: (id: number) => void;
}> = (props) => (
  <ListModal {...props} title="出發前 TODO" colorClass="text-green-600" icon={<ListTodo />} itemTextKey="text" itemDoneKey="done" />
);