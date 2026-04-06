import React, { useState } from 'react';
import { Plus, Trash2, CheckCircle } from 'lucide-react';

const ComplexApp = () => {
  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState('');

  const addTask = () => {
    if (input.trim()) {
      setTasks([...tasks, { id: Date.now(), text: input, completed: false }]);
      setInput('');
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 text-white p-8">
      <div className="max-w-2xl mx-auto">
        <header className="flex justify-between items-center mb-12">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
            TaskMaster Pro
          </h1>
          <span className="bg-slate-800 px-4 py-1 rounded-full text-sm">
            {tasks.length} Tarefas
          </span>
        </header>

        {/* Input Complexo com Glassmorphism */}
        <div className="relative mb-8">
          <input 
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="w-full bg-slate-800 border border-slate-700 rounded-xl px-6 py-4 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
            placeholder="O que vamos construir hoje?"
          />
          <button 
            onClick={addTask}
            className="absolute right-2 top-2 bg-blue-600 hover:bg-blue-500 p-2 rounded-lg transition-colors"
          >
            <Plus size={24} />
          </button>
        </div>

        {/* Lista Dinâmica */}
        <div className="space-y-4">
          {tasks.map(task => (
            <div key={task.id} className="flex items-center justify-between bg-slate-800 p-4 rounded-xl border-l-4 border-blue-500 animate-in fade-in slide-in-from-bottom-2">
              <span className="text-lg">{task.text}</span>
              <button 
                onClick={() => setTasks(tasks.filter(t => t.id !== task.id))}
                className="text-slate-500 hover:text-red-400 transition-colors"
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