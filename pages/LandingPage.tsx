import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Bell, Calendar, BarChart, Target, Clock, CheckCircle } from 'lucide-react';

export const LandingPage: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-900 to-slate-900 text-white overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-32 relative z-10">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              نظّم وقتك، حقّق <span className="text-blue-400">أحلامك</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-300 mb-10 leading-relaxed">
              أداة متكاملة للطلاب والمحترفين تساعدك على إنشاء جداول مذاكرة ذكية، إدارة مهامك اليومية، وتتبع إنجازك بدقة عالية.
            </p>
            
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link 
                to="/planner" 
                className="bg-blue-600 hover:bg-blue-500 text-white px-8 py-4 rounded-full font-bold text-lg transition-all transform hover:scale-105 flex items-center justify-center gap-2 shadow-lg shadow-blue-900/50"
              >
                ابدأ الآن
                <ArrowLeft size={20} />
              </Link>
              <Link 
                to="/tasks" 
                className="bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white px-8 py-4 rounded-full font-bold text-lg transition-all flex items-center justify-center border border-white/20"
              >
                جرب إدارة المهام
              </Link>
            </div>
          </div>
        </div>

        {/* Wave Shape */}
        <div className="absolute bottom-0 w-full overflow-hidden leading-none">
            <svg className="relative block w-full h-[100px]" data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
                <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" className="fill-slate-50"></path>
            </svg>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">مميزات التطبيق</h2>
            <div className="w-20 h-1 bg-blue-600 mx-auto rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-shadow duration-300 border border-gray-100 group">
              <div className="w-14 h-14 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                <Bell size={28} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">منبه تذكير</h3>
              <p className="text-gray-600 leading-relaxed">
                نظام تنبيهات ذكي يساعدك على عدم تفويت أي موعد أو مهمة مهمة خلال يومك.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-shadow duration-300 border border-gray-100 group">
              <div className="w-14 h-14 bg-emerald-100 text-emerald-600 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                <Calendar size={28} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">جداول ذكية</h3>
              <p className="text-gray-600 leading-relaxed">
                أنشئ جداول يومية وأسبوعية تلقائياً بناءً على أولوياتك ووقت فراغك.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-shadow duration-300 border border-gray-100 group">
              <div className="w-14 h-14 bg-purple-100 text-purple-600 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-purple-600 group-hover:text-white transition-colors">
                <Target size={28} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">خطة مذاكرة</h3>
              <p className="text-gray-600 leading-relaxed">
                مولد خطط مذاكرة يوزع المنهج بناءً على صعوبة المواد وموعد الامتحان.
              </p>
            </div>

            {/* Feature 4 */}
            <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-shadow duration-300 border border-gray-100 group">
              <div className="w-14 h-14 bg-amber-100 text-amber-600 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-amber-600 group-hover:text-white transition-colors">
                <CheckCircle size={28} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">عدّاد إنجاز</h3>
              <p className="text-gray-600 leading-relaxed">
                تتبع مهامك المنجزة وشاهد نسبة تقدمك اليومية لتحفيزك على الاستمرار.
              </p>
            </div>

            {/* Feature 5 */}
            <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-shadow duration-300 border border-gray-100 group">
              <div className="w-14 h-14 bg-rose-100 text-rose-600 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-rose-600 group-hover:text-white transition-colors">
                <BarChart size={28} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">تحليل الوقت</h3>
              <p className="text-gray-600 leading-relaxed">
                رسوم بيانية توضيحية تظهر لك أين يذهب وقتك وكيفية تحسين إنتاجيتك.
              </p>
            </div>

             {/* Feature 6 */}
             <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-shadow duration-300 border border-gray-100 group">
              <div className="w-14 h-14 bg-indigo-100 text-indigo-600 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                <Clock size={28} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">حفظ محلي</h3>
              <p className="text-gray-600 leading-relaxed">
                بياناتك آمنة على جهازك الشخصي، لا حاجة للاتصال بالإنترنت للوصول لبياناتك.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};