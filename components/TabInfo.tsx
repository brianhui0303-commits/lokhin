import React from 'react';
import { Utensils, Train, Phone, AlertTriangle, Info } from 'lucide-react';

export const TabInfo: React.FC = () => {
  return (
    <div className="pb-24">
      <h3 className="font-bold text-gray-400 mb-3 pl-1 text-sm uppercase tracking-wider">實用工具</h3>
      <div className="grid grid-cols-2 gap-3 mb-8">
        <a href="https://tabelog.com/" target="_blank" rel="noreferrer" className="bg-white rounded-2xl p-5 flex flex-col items-center justify-center hover:bg-orange-50 transition shadow-sm border border-gray-100 gap-2">
          <Utensils className="text-orange-400" size={32} />
          <div className="text-center">
            <span className="font-bold text-gray-700 block">Tabelog</span>
            <span className="text-xs text-gray-400">找餐廳</span>
          </div>
        </a>
        <div className="bg-white rounded-2xl p-5 flex flex-col items-center justify-center hover:bg-blue-50 transition shadow-sm border border-gray-100 gap-2 cursor-pointer">
          <Train className="text-blue-400" size={32} />
          <div className="text-center">
            <span className="font-bold text-gray-700 block">乘換案內</span>
            <span className="text-xs text-gray-400">查交通</span>
          </div>
        </div>
      </div>

      <h3 className="font-bold text-red-400 mb-3 pl-1 text-sm uppercase tracking-wider flex items-center gap-2">
        <AlertTriangle size={16} /> 緊急聯絡 (點擊撥打)
      </h3>
      <div className="space-y-3">
        <a href="tel:110" className="bg-white rounded-xl p-4 flex items-center justify-between border-l-4 border-red-500 shadow-sm active:bg-gray-50">
          <span className="font-bold ml-2 text-gray-700">報警 (Police)</span>
          <span className="bg-red-50 text-red-600 px-3 py-1 rounded-lg font-mono font-bold text-sm">110</span>
        </a>
        <a href="tel:119" className="bg-white rounded-xl p-4 flex items-center justify-between border-l-4 border-red-500 shadow-sm active:bg-gray-50">
          <span className="font-bold ml-2 text-gray-700">火警/救護 (Fire)</span>
          <span className="bg-red-50 text-red-600 px-3 py-1 rounded-lg font-mono font-bold text-sm">119</span>
        </a>
        <a href="tel:0335010110" className="bg-white rounded-xl p-4 flex items-center justify-between border-l-4 border-blue-500 shadow-sm active:bg-gray-50">
          <span className="font-bold ml-2 text-gray-700">英語警局熱線</span>
          <span className="bg-blue-50 text-blue-600 px-3 py-1 rounded-lg font-mono font-bold text-sm">03-3501-0110</span>
        </a>
        <a href="tel:171" className="bg-white rounded-xl p-4 flex items-center justify-between border-l-4 border-green-500 shadow-sm active:bg-gray-50">
          <span className="font-bold ml-2 text-gray-700">災害留言板</span>
          <span className="bg-green-50 text-green-600 px-3 py-1 rounded-lg font-mono font-bold text-sm">171</span>
        </a>
        <a href="tel:0476348000" className="bg-white rounded-xl p-4 flex items-center justify-between border-l-4 border-gray-400 shadow-sm active:bg-gray-50">
          <span className="font-bold ml-2 text-gray-700">成田機場查詢</span>
          <span className="bg-gray-100 text-gray-600 px-3 py-1 rounded-lg font-mono font-bold text-xs">0476-34-8000</span>
        </a>
      </div>
    </div>
  );
};