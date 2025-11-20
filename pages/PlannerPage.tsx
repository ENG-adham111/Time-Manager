import React, { useState, useEffect } from 'react';
import { Plus, Trash2, Book, FileText, Download } from 'lucide-react';
import { Subject, Difficulty, StudyPlan, GeneratedPlanItem } from '../types';

export const PlannerPage: React.FC = () => {
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [newSubject, setNewSubject] = useState('');
  const [difficulty, setDifficulty] = useState<Difficulty>(Difficulty.MEDIUM);
  const [examDate, setExamDate] = useState('');
  const [generatedPlan, setGeneratedPlan] = useState<StudyPlan | null>(null);

  // Load plan from local storage on mount
  useEffect(() => {
    const savedPlan = localStorage.getItem('studyPlan');
    if (savedPlan) {
      setGeneratedPlan(JSON.parse(savedPlan));
    }
  }, []);

  const addSubject = () => {
    if (!newSubject.trim()) return;
    const subject: Subject = {
      id: Date.now().toString(),
      name: newSubject,
      difficulty: difficulty,
    };
    setSubjects([...subjects, subject]);
    setNewSubject('');
  };

  const removeSubject = (id: string) => {
    setSubjects(subjects.filter(s => s.id !== id));
  };

  const generatePlan = () => {
    if (subjects.length === 0 || !examDate) {
      alert('الرجاء إضافة مواد وتحديد موعد الامتحان');
      return;
    }

    // Algorithm: Weighted Distribution
    const now = new Date();
    const exam = new Date(examDate);
    const daysRemaining = Math.ceil((exam.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));

    if (daysRemaining <= 0) {
      alert('تاريخ الامتحان يجب أن يكون في المستقبل');
      return;
    }

    // Difficulty Weights: Hard=3, Medium=2, Easy=1
    const getWeight = (d: Difficulty) => (d === Difficulty.HARD ? 3 : d === Difficulty.MEDIUM ? 2 : 1);
    const totalWeight = subjects.reduce((acc, s) => acc + getWeight(s.difficulty), 0);
    
    // Assume 4 hours of study per day (configurable in a real app, but fixed for this logic)
    const studyHoursPerDay = 4; 
    const totalStudyHours = daysRemaining * studyHoursPerDay;

    const schedule: GeneratedPlanItem[] = subjects.map(subject => {
      const weight = getWeight(subject.difficulty);
      const ratio = weight / totalWeight;
      const allocatedHours = Math.round(totalStudyHours * ratio);
      
      return {
        subjectName: subject.name,
        difficulty: subject.difficulty,
        hoursAllocated: allocatedHours,
        notes: `ركز على هذه المادة لمدة ${allocatedHours} ساعة إجمالية حتى الامتحان.`
      };
    });

    const plan: StudyPlan = {
      id: Date.now().toString(),
      examDate,
      subjects,
      schedule,
      createdAt: new Date().toISOString()
    };

    setGeneratedPlan(plan);
    localStorage.setItem('studyPlan', JSON.stringify(plan));
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-10 no-print">
          <h1 className="text-3xl font-bold text-gray-900">مولد خطة المذاكرة الذكية</h1>
          <p className="mt-2 text-gray-600">أدخل موادك وسنقوم بإنشاء جدول زمني مثالي لك</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Input Section - Hide on Print */}
          <div className="bg-white rounded-2xl shadow-sm p-6 border border-gray-100 no-print h-fit">
            <h2 className="text-xl font-bold mb-6 flex items-center gap-2 text-blue-700">
              <Book size={24} />
              إدخال البيانات
            </h2>

            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">موعد الامتحان</label>
                <input
                  type="date"
                  value={examDate}
                  onChange={(e) => setExamDate(e.target.value)}
                  className="w-full rounded-lg border-gray-300 border p-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div className="space-y-4 border-t border-gray-100 pt-4">
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="اسم المادة"
                    value={newSubject}
                    onChange={(e) => setNewSubject(e.target.value)}
                    className="flex-1 rounded-lg border-gray-300 border p-3 focus:ring-2 focus:ring-blue-500"
                  />
                  <select
                    value={difficulty}
                    onChange={(e) => setDifficulty(e.target.value as Difficulty)}
                    className="rounded-lg border-gray-300 border p-3 bg-white"
                  >
                    <option value={Difficulty.EASY}>سهل</option>
                    <option value={Difficulty.MEDIUM}>متوسط</option>
                    <option value={Difficulty.HARD}>صعب</option>
                  </select>
                  <button
                    onClick={addSubject}
                    className="bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-lg transition-colors"
                  >
                    <Plus size={24} />
                  </button>
                </div>

                <div className="space-y-2 mt-4 max-h-60 overflow-y-auto">
                  {subjects.map((s) => (
                    <div key={s.id} className="flex items-center justify-between bg-slate-50 p-3 rounded-lg border border-gray-200">
                      <div className="flex items-center gap-3">
                        <span className={`w-3 h-3 rounded-full ${
                          s.difficulty === Difficulty.HARD ? 'bg-red-500' : 
                          s.difficulty === Difficulty.MEDIUM ? 'bg-yellow-500' : 'bg-green-500'
                        }`}></span>
                        <span className="font-medium">{s.name}</span>
                        <span className="text-xs text-gray-500">({s.difficulty === Difficulty.HARD ? 'صعب' : s.difficulty === Difficulty.MEDIUM ? 'متوسط' : 'سهل'})</span>
                      </div>
                      <button onClick={() => removeSubject(s.id)} className="text-red-500 hover:text-red-700">
                        <Trash2 size={18} />
                      </button>
                    </div>
                  ))}
                  {subjects.length === 0 && (
                    <div className="text-center text-gray-400 py-4 text-sm">لم يتم إضافة مواد بعد</div>
                  )}
                </div>
              </div>

              <button
                onClick={generatePlan}
                className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-3 rounded-xl font-bold shadow-lg hover:shadow-xl transition-all transform hover:scale-[1.02]"
              >
                إنشاء الخطة
              </button>
            </div>
          </div>

          {/* Output Section */}
          <div className="bg-white rounded-2xl shadow-sm p-6 border border-gray-100 min-h-[500px]">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold flex items-center gap-2 text-emerald-700">
                <FileText size={24} />
                الخطة المقترحة
              </h2>
              {generatedPlan && (
                <button 
                  onClick={handlePrint}
                  className="text-blue-600 hover:bg-blue-50 p-2 rounded-lg flex items-center gap-2 text-sm font-medium transition-colors no-print"
                >
                  <Download size={18} />
                  تحميل PDF
                </button>
              )}
            </div>

            {generatedPlan ? (
              <div className="space-y-6" id="printable-plan">
                <div className="bg-blue-50 p-4 rounded-xl text-center">
                  <p className="text-blue-800 font-bold text-lg">الهدف: الامتحان يوم {generatedPlan.examDate}</p>
                  <p className="text-blue-600 text-sm">عدد المواد: {generatedPlan.subjects.length}</p>
                </div>

                <div className="space-y-4">
                  {generatedPlan.schedule.map((item, index) => (
                    <div key={index} className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm hover:border-blue-300 transition-colors">
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="font-bold text-lg text-gray-800">{item.subjectName}</h3>
                        <span className={`px-2 py-1 rounded text-xs font-bold ${
                          item.difficulty === Difficulty.HARD ? 'bg-red-100 text-red-700' :
                          item.difficulty === Difficulty.MEDIUM ? 'bg-yellow-100 text-yellow-700' :
                          'bg-green-100 text-green-700'
                        }`}>
                          {item.hoursAllocated} ساعة إجمالية
                        </span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
                        <div 
                          className="bg-blue-600 h-2 rounded-full" 
                          style={{ width: `${(item.hoursAllocated / 100) * 100}%`, maxWidth: '100%' }} // Visual representation
                        ></div>
                      </div>
                      <p className="text-sm text-gray-600">{item.notes}</p>
                    </div>
                  ))}
                </div>
                
                <div className="mt-8 text-center text-gray-400 text-xs hidden print:block">
                  Created by Adham-Web-Developer | 01091569465
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center h-64 text-gray-400">
                <Book size={48} className="mb-4 opacity-20" />
                <p>قم بإدخال البيانات لإنشاء خطتك الدراسية</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};