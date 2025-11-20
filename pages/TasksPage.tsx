import React, { useState, useEffect } from 'react';
import { Plus, Check, Trash2, Clock, AlertCircle } from 'lucide-react';
import { Task } from '../types';

export const TasksPage: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [taskTitle, setTaskTitle] = useState('');
  const [priority, setPriority] = useState<'Low' | 'Medium' | 'High'>('Medium');
  const [dueDate, setDueDate] = useState('');

  useEffect(() => {
    const savedTasks = localStorage.getItem('tasks');
    if (savedTasks) {
      setTasks(JSON.parse(savedTasks));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  const addTask = () => {
    if (!taskTitle.trim()) return;
    
    const newTask: Task = {
      id: Date.now().toString(),
      title: taskTitle,
      priority,
      completed: false,
      dueDate: dueDate || new Date().toISOString().split('T')[0]
    };
    
    setTasks([newTask, ...tasks]);
    setTaskTitle('');
    setDueDate('');
  };

  const toggleTask = (id: string) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const deleteTask = (id: string) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  const getPriorityColor = (p: string) => {
    switch(p) {
      case 'High': return 'text-red-600 bg-red-50 border-red-100';
      case 'Medium': return 'text-yellow-600 bg-yellow-50 border-yellow-100';
      default: return 'text-green-600 bg-green-50 border-green-100';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">إدارة المهام</h1>
          <p className="text-gray-600">نظم يومك، حدد أولوياتك، وأنجز المزيد.</p>
        </div>

        {/* Input Card */}
        <div className="bg-white rounded-2xl shadow-sm p-6 mb-8 border border-gray-100">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <label className="block text-xs font-medium text-gray-500 mb-1">المهمة</label>
              <input
                type="text"
                value={taskTitle}
                onChange={(e) => setTaskTitle(e.target.value)}
                placeholder="ماذا تريد أن تنجز اليوم؟"
                className="w-full rounded-lg border border-gray-200 p-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                onKeyDown={(e) => e.key === 'Enter' && addTask()}
              />
            </div>
            <div className="w-full md:w-40">
              <label className="block text-xs font-medium text-gray-500 mb-1">الأولوية</label>
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value as any)}
                className="w-full rounded-lg border border-gray-200 p-3 bg-white"
              >
                <option value="Low">منخفضة</option>
                <option value="Medium">متوسطة</option>
                <option value="High">عالية</option>
              </select>
            </div>
            <div className="w-full md:w-40">
               <label className="block text-xs font-medium text-gray-500 mb-1">الموعد</label>
               <input
                  type="date"
                  value={dueDate}
                  onChange={(e) => setDueDate(e.target.value)}
                  className="w-full rounded-lg border border-gray-200 p-3"
               />
            </div>
            <div className="flex items-end">
              <button
                onClick={addTask}
                className="w-full md:w-auto bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-lg transition-colors flex justify-center items-center"
              >
                <Plus size={24} />
              </button>
            </div>
          </div>
        </div>

        {/* Task Stats */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          <div className="bg-white p-4 rounded-xl border border-gray-100 text-center">
            <div className="text-2xl font-bold text-gray-800">{tasks.length}</div>
            <div className="text-xs text-gray-500">الكل</div>
          </div>
          <div className="bg-white p-4 rounded-xl border border-gray-100 text-center">
            <div className="text-2xl font-bold text-green-600">{tasks.filter(t => t.completed).length}</div>
            <div className="text-xs text-gray-500">منجز</div>
          </div>
          <div className="bg-white p-4 rounded-xl border border-gray-100 text-center">
            <div className="text-2xl font-bold text-orange-500">{tasks.filter(t => !t.completed).length}</div>
            <div className="text-xs text-gray-500">قيد الانتظار</div>
          </div>
        </div>

        {/* Task List */}
        <div className="space-y-3">
          {tasks.length === 0 && (
            <div className="text-center py-12 text-gray-400 bg-white rounded-2xl border border-dashed border-gray-200">
              <Check size={48} className="mx-auto mb-4 opacity-20" />
              <p>لا توجد مهام حالياً، ابدأ بإضافة مهمة جديدة!</p>
            </div>
          )}
          
          {tasks.map((task) => (
            <div 
              key={task.id} 
              className={`group flex items-center justify-between bg-white p-4 rounded-xl border transition-all duration-200 ${
                task.completed ? 'border-gray-100 bg-gray-50' : 'border-gray-100 hover:border-blue-200 hover:shadow-sm'
              }`}
            >
              <div className="flex items-center gap-4 flex-1">
                <button
                  onClick={() => toggleTask(task.id)}
                  className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${
                    task.completed ? 'bg-green-500 border-green-500 text-white' : 'border-gray-300 text-transparent hover:border-green-500'
                  }`}
                >
                  <Check size={14} />
                </button>
                
                <div className="flex-1">
                  <p className={`font-medium text-lg transition-all ${task.completed ? 'text-gray-400 line-through' : 'text-gray-800'}`}>
                    {task.title}
                  </p>
                  <div className="flex gap-2 items-center mt-1">
                    <span className={`text-xs px-2 py-0.5 rounded-full border ${getPriorityColor(task.priority)}`}>
                      {task.priority === 'High' ? 'عالية' : task.priority === 'Medium' ? 'متوسطة' : 'منخفضة'}
                    </span>
                    {task.dueDate && (
                        <span className="text-xs text-gray-400 flex items-center gap-1">
                            <Clock size={10} /> {task.dueDate}
                        </span>
                    )}
                  </div>
                </div>
              </div>

              <button 
                onClick={() => deleteTask(task.id)}
                className="text-gray-300 hover:text-red-500 p-2 transition-colors"
              >
                <Trash2 size={20} />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};