import React from 'react';
import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-white mt-auto no-print">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-right">
          
          {/* Brand */}
          <div className="flex flex-col items-center md:items-start gap-2">
            <h3 className="text-lg font-bold text-blue-400">Adham Web Developer</h3>
            <p className="text-sm text-gray-400 max-w-xs">
              منصتك الذكية لإدارة الوقت وتنظيم المذاكرة بأسلوب عصري واحترافي.
            </p>
          </div>

          {/* Links */}
          <div className="flex flex-col items-center md:items-start gap-2">
            <h4 className="font-semibold text-gray-200 mb-2">روابط سريعة</h4>
            <div className="flex flex-wrap justify-center md:justify-start gap-4 text-sm text-gray-400">
              <Link to="/" className="hover:text-white transition-colors">الرئيسية</Link>
              <Link to="/planner" className="hover:text-white transition-colors">الخطة</Link>
              <Link to="/tasks" className="hover:text-white transition-colors">المهام</Link>
              <Link to="/dashboard" className="hover:text-white transition-colors">الإنجاز</Link>
              <Link to="/about" className="hover:text-white transition-colors">عن المطور</Link>
            </div>
          </div>

          {/* Contact & Prayer */}
          <div className="flex flex-col items-center md:items-start gap-3">
            <div className="bg-slate-800 px-4 py-2 rounded-full text-sm font-mono text-blue-300 border border-slate-700">
              01091569465
            </div>
            <div className="flex items-center gap-2 text-emerald-400 font-bold animate-pulse">
              <Heart size={16} className="fill-current" />
              <span>صلي علي النبي</span>
              <Heart size={16} className="fill-current" />
            </div>
          </div>
        </div>
        
        <div className="border-t border-slate-800 mt-8 pt-6 text-center text-sm text-gray-500">
          © 2025 Adham-Web-Developer | جميع الحقوق محفوظة
        </div>
      </div>
    </footer>
  );
};