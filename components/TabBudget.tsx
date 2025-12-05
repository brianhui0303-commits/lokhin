import React, { useState } from 'react';
import { ArrowRightLeft, Plus } from 'lucide-react';
import { AppState } from '../types';
import { HKD_RATE } from '../constants';

interface TabBudgetProps {
  state: AppState;
  setState: React.Dispatch<React.SetStateAction<AppState>>;
}

export const TabBudget: React.FC<TabBudgetProps> = ({ state, setState }) => {
  const { expenses } = state;
  const [calcInput, setCalcInput] = useState<string>('');
  const [isJpyToHkd, setIsJpyToHkd] = useState(true);
  const [quickName, setQuickName] = useState('');
  const [quickCost, setQuickCost] = useState('');

  const totalJpy = expenses.reduce((sum, item) => sum + item.cost, 0);
  const totalHkd = totalJpy * HKD_RATE;

  const handleCalcChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCalcInput(e.target.value);
  };

  const calcResult = () => {
    const val = parseFloat(calcInput) || 0;
    if (isJpyToHkd) return `$ ${(val * HKD_RATE).toFixed(1)}`;
    return `¥ ${(val / HKD_RATE).toFixed(0)}`;
  };

  const addQuickExpense = () => {
    if (!quickName || !quickCost) return;
    const cost = parseInt(quickCost);
    if (isNaN(cost)) return;

    const newItem = {
      id: Date.now(),
      name: quickName,
      cost: cost,
      day: state.currentDay,
    };

    setState(prev => ({
      ...prev,
      expenses: [...prev.expenses, newItem]
    }));

    setQuickName('');
    setQuickCost('');
  };

  // Sort expenses by day desc
  const sortedExpenses = [...expenses].sort((a, b) => b.day - a.day);

  return (
    <div className="pb-24">
      {/* Total Card */}
      <div className="bg-white rounded-2xl p-6 mb-4 text-center shadow-sm border border-gray-100">
        <p className="text-gray-400 text-xs font-bold mb-1 tracking-widest uppercase">Total Spending (HKD)</p>
        <h2 className="text-4xl font-bold text-gray-800 font-mono tracking-tighter">${totalHkd.toLocaleString(undefined, { maximumFractionDigits: 1 })}</h2>
        <div className="mt-4 inline-block bg-yellow-50 px-4 py-1 rounded-full text-xs text-yellow-700 font-bold">
          日幣總計: ¥{totalJpy.toLocaleString()}
        </div>
      </div>

      {/* Converter */}
      <div className="bg-white rounded-2xl p-4 mb-4 shadow-sm border border-gray-100">
        <h3 className="font-bold text-gray-700 mb-3 flex items-center gap-2">
          <ArrowRightLeft className="text-yellow-500" size={18} />
          匯率小幫手
        </h3>
        <div className="flex items-center gap-2 mb-2">
          <input 
            type="number" 
            value={calcInput}
            onChange={handleCalcChange}
            placeholder="輸入金額" 
            className="flex-1 p-3 border border-gray-200 rounded-xl bg-gray-50 focus:ring-2 focus:ring-yellow-200 outline-none transition-all"
          />
          <button 
            onClick={() => setIsJpyToHkd(!isJpyToHkd)}
            className="bg-gray-100 px-4 py-3 rounded-xl whitespace-nowrap text-sm font-bold text-gray-600 active:bg-gray-200 transition-colors"
          >
            {isJpyToHkd ? 'JPY → HKD' : 'HKD → JPY'}
          </button>
        </div>
        <div className="text-right font-bold text-2xl text-yellow-600 font-mono pr-2">
          {calcResult()}
        </div>
      </div>

      {/* Quick Add */}
      <div className="bg-white rounded-2xl p-4 mb-6 shadow-sm border border-gray-100">
        <h3 className="font-bold text-gray-700 mb-3 flex items-center gap-2">
          <Plus className="text-yellow-500" size={18} />
          快速記帳
        </h3>
        <div className="grid grid-cols-2 gap-2 mb-3">
          <input 
            type="text" 
            value={quickName}
            onChange={(e) => setQuickName(e.target.value)}
            placeholder="項目 (如: 拉麵)" 
            className="p-3 border border-gray-200 rounded-xl bg-gray-50 outline-none focus:ring-2 focus:ring-yellow-200"
          />
          <input 
            type="number" 
            value={quickCost}
            onChange={(e) => setQuickCost(e.target.value)}
            placeholder="金額 (JPY)" 
            className="p-3 border border-gray-200 rounded-xl bg-gray-50 outline-none focus:ring-2 focus:ring-yellow-200"
          />
        </div>
        <button 
          onClick={addQuickExpense}
          className="w-full bg-yellow-400 text-white font-bold py-3 rounded-xl shadow-md shadow-yellow-100 active:scale-95 transition-transform"
        >
          加入並繼續
        </button>
      </div>

      {/* List */}
      <div className="space-y-3">
        {sortedExpenses.map((e) => (
          <div key={e.id} className="bg-white rounded-xl p-3 flex justify-between items-center shadow-sm border border-gray-50">
            <div className="flex items-center gap-3">
              <div className="bg-yellow-100 text-yellow-700 w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold shadow-inner">
                D{e.day}
              </div>
              <span className="font-bold text-gray-700">{e.name}</span>
            </div>
            <div className="text-right">
              <div className="font-bold text-gray-800 font-mono">¥{e.cost.toLocaleString()}</div>
              <div className="text-xs text-gray-400 font-mono">$ {(e.cost * HKD_RATE).toFixed(1)}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};