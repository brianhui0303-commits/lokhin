import React, { useState } from 'react';
import { Map as MapIcon, ExternalLink, Crosshair } from 'lucide-react';

export const TabMap: React.FC = () => {
  const [loading, setLoading] = useState(true);

  return (
    <div className="pb-24 h-full flex flex-col">
      <div className="bg-white rounded-2xl p-2 h-[65vh] relative overflow-hidden shadow-sm border border-gray-100 shrink-0">
        {loading && (
          <div className="absolute inset-0 flex items-center justify-center bg-gray-50 text-gray-400 flex-col z-0">
            <MapIcon size={48} className="mb-2 opacity-20" />
            <p className="animate-pulse">Google Maps 載入中...</p>
          </div>
        )}
        <iframe 
          title="Google Map"
          width="100%" 
          height="100%" 
          style={{ border: 0, position: 'relative', zIndex: 10, borderRadius: '12px' }} 
          loading="lazy" 
          allowFullScreen 
          referrerPolicy="no-referrer-when-downgrade"
          onLoad={() => setLoading(false)}
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d207446.973053896!2d139.60078274635816!3d35.66816252358872!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x60188b857628235d%3A0xcdd8aef709a2b520!2sTokyo%2C%20Japan!5e0!3m2!1sen!2shk!4v1709620000000!5m2!1sen!2shk">
        </iframe>
      </div>
      
      <div className="mt-4 grid grid-cols-2 gap-3">
        <a 
          href="https://www.google.com/maps/search/?api=1&query=Tokyo" 
          target="_blank" 
          rel="noreferrer"
          className="bg-white p-4 rounded-2xl shadow-sm text-blue-500 font-bold border border-blue-50 flex flex-col items-center justify-center gap-2 active:bg-blue-50 transition"
        >
          <ExternalLink size={24} />
          <span>開啟地圖 App</span>
        </a>
        <button 
          onClick={() => alert('已定位目前位置！')} 
          className="bg-white p-4 rounded-2xl shadow-sm text-green-500 font-bold border border-green-50 flex flex-col items-center justify-center gap-2 active:bg-green-50 transition"
        >
          <Crosshair size={24} />
          <span>我的位置</span>
        </button>
      </div>
    </div>
  );
};