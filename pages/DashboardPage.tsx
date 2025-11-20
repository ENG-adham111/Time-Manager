import React, { useState, useEffect } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend } from 'recharts';
import { Task, StudyPlan } from '../types';
import { Trophy, Clock, Calendar, CheckCircle } from 'lucide-react';

export const DashboardPage: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [plan, setPlan] = useState<StudyPlan | null>(null);

  useEffect(() => {
    const savedTasks = localStorage.getItem('tasks');
    const savedPlan = localStorage.getItem('studyPlan');
    if (savedTasks) setTasks(JSON.parse(savedTasks));
    if (savedPlan) setPlan(JSON.parse(savedPlan));
  }, []);

  // Calculation
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(t => t.completed).length;
  const completionRate = totalTasks === 0 ? 0 : Math.round((completedTasks / totalTasks) * 100);
  
  const pieData = [
    { name: 'منجز', value: completedTasks },
    { name: 'متبقي', value: totalTasks - completedTasks },
  ];
  const COLORS = ['#10B981', '#F3F4F6']; // Green & Gray

  const barData = plan ? plan.schedule.map(item => ({
    name: item.subjectName,
    hours: item.hoursAllocated
  })) : [];

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">لوحة الإنجاز والتحليلات</h1>

        {/* Top Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex items-center gap-4">
            <div className="p-3 bg-blue-100 text-blue-600 rounded-xl">
              <CheckCircle size={24} />
            </div>
            <div>
              <p className="text-sm text-gray-500">نسبة إنجاز اليوم</p>
              <h3 className="text-2xl font-bold text-gray-900">{completionRate}%</h3>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex items-center gap-4">
            <div className="p-3 bg-green-100 text-green-600 rounded-xl">
              <Trophy size={24} />
            </div>
            <div>
              <p className="text-sm text-gray-500">مهام مكتملة</p>
              <h3 className="text-2xl font-bold text-gray-900">{completedTasks} / {totalTasks}</h3>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex items-center gap-4">
            <div className="p-3 bg-purple-100 text-purple-600 rounded-xl">
              <Calendar size={24} />
            </div>
            <div>
              <p className="text-sm text-gray-500">موعد الامتحان</p>
              <h3 className="text-lg font-bold text-gray-900">{plan ? plan.examDate : '--/--/----'}</h3>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex items-center gap-4">
            <div className="p-3 bg-orange-100 text-orange-600 rounded-xl">
              <Clock size={24} />
            </div>
            <div>
              <p className="text-sm text-gray-500">ساعات مذاكرة</p>
              <h3 className="text-2xl font-bold text-gray-900">
                {plan ? plan.schedule.reduce((acc, curr) => acc + curr.hoursAllocated, 0) : 0}
              </h3>
            </div>
          </div>
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* Task Completion Chart */}
          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm min-h-[400px]">
            <h3 className="text-lg font-bold text-gray-800 mb-6">تحليل إنجاز المهام</h3>
            {totalTasks > 0 ? (
              <div className="h-72 w-full relative">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={pieData}
                      cx="50%"
                      cy="50%"
                      innerRadius={80}
                      outerRadius={110}
                      fill="#8884d8"
                      paddingAngle={5}
                      dataKey="value"
                      stroke="none"
                    >
                      {pieData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <div className="text-center">
                    <span className="text-4xl font-bold text-gray-800">{completionRate}%</span>
                    <p className="text-xs text-gray-500">معدل الإنجاز</p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="h-72 flex items-center justify-center text-gray-400">
                لا توجد بيانات مهام
              </div>
            )}
          </div>

          {/* Study Hours Distribution */}
          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm min-h-[400px]">
            <h3 className="text-lg font-bold text-gray-800 mb-6">توزيع ساعات المذاكرة</h3>
            {plan ? (
              <div className="h-72 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={barData}>
                    <XAxis dataKey="name" tick={{fontSize: 12}} interval={0} />
                    <YAxis />
                    <Tooltip cursor={{fill: '#F3F4F6'}} />
                    <Bar dataKey="hours" fill="#3B82F6" radius={[4, 4, 0, 0]} barSize={40} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            ) : (
               <div className="h-72 flex items-center justify-center text-gray-400">
                لا توجد خطة مذاكرة نشطة
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};