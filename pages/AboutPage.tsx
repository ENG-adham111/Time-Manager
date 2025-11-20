import React from 'react';
import { Code, Mail, Smartphone, MapPin, Heart, Globe } from 'lucide-react';

export const AboutPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-900 text-white py-12 px-4">
      <div className="max-w-3xl mx-auto">
        <div className="bg-slate-800 rounded-3xl shadow-2xl overflow-hidden border border-slate-700">
          
          {/* Header/Banner */}
          <div className="bg-gradient-to-r from-blue-600 to-indigo-600 h-32 sm:h-48 relative">
            <div className="absolute -bottom-16 left-1/2 transform -translate-x-1/2">
              <div className="w-32 h-32 bg-slate-900 rounded-full flex items-center justify-center border-4 border-slate-800 shadow-xl">
                 <Code size={50} className="text-blue-500" />
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="pt-20 pb-12 px-8 text-center">
            <h1 className="text-3xl font-bold mb-2 text-white">Adham Ahmed</h1>
            <p className="text-blue-400 font-medium mb-8 tracking-wide">Professional Web Developer</p>

            <div className="grid gap-6 max-w-lg mx-auto">
              
              {/* Info Item */}
              <div className="bg-slate-700/50 p-4 rounded-xl flex items-center gap-4 transition-transform hover:scale-105">
                <div className="p-3 bg-blue-600/20 rounded-lg text-blue-400">
                  <Smartphone size={24} />
                </div>
                <div className="text-right">
                  <p className="text-xs text-gray-400">رقم الهاتف</p>
                  <p className="font-mono text-lg font-bold">01091569465</p>
                </div>
              </div>

              {/* Info Item */}
              <div className="bg-slate-700/50 p-4 rounded-xl flex items-center gap-4 transition-transform hover:scale-105">
                <div className="p-3 bg-purple-600/20 rounded-lg text-purple-400">
                  <Code size={24} />
                </div>
                <div className="text-right">
                  <p className="text-xs text-gray-400">المهنة</p>
                  <p className="font-bold">Full Stack Web Developer</p>
                </div>
              </div>

               {/* Info Item */}
               <div className="bg-slate-700/50 p-4 rounded-xl flex items-center gap-4 transition-transform hover:scale-105">
                <div className="p-3 bg-emerald-600/20 rounded-lg text-emerald-400">
                  <Globe size={24} />
                </div>
                <div className="text-right">
                  <p className="text-xs text-gray-400">الموقع</p>
                  <p className="font-bold">Adham Web Developer</p>
                </div>
              </div>

            </div>

            {/* Special Message */}
            <div className="mt-12 py-6 bg-slate-900 rounded-2xl border border-slate-700 relative overflow-hidden">
              <div className="absolute inset-0 bg-emerald-500/5 animate-pulse"></div>
              <div className="relative z-10 flex flex-col items-center gap-2">
                <Heart className="text-emerald-500 fill-emerald-500 animate-bounce" size={32} />
                <h3 className="text-2xl font-bold text-emerald-400">صلي علي النبي</h3>
                <p className="text-gray-400 text-sm">اللهم صل وسلم وبارك على سيدنا محمد</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};