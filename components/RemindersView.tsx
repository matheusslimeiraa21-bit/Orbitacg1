
import React, { useState } from 'react';
// Added ChevronRight to the import list
import { Plus, Check, Droplets, Sparkles, Clock, ChevronRight } from 'lucide-react';

interface CareTask {
  id: string;
  name: string;
  piece: string;
  lastDone: string;
  frequency: string;
  done: boolean;
}

const INITIAL_TASKS: CareTask[] = [
  { id: '1', name: 'Limpeza Básica', piece: 'Colar de Pérola', lastDone: 'Há 15 dias', frequency: 'Mensal', done: false },
  { id: '2', name: 'Polimento', piece: 'Anel de Noivado', lastDone: 'Há 30 dias', frequency: 'Trimestral', done: true },
  { id: '3', name: 'Verificação de Garra', piece: 'Brincos Diamante', lastDone: 'Há 60 dias', frequency: 'Semestral', done: false },
];

const RemindersView: React.FC = () => {
  const [tasks, setTasks] = useState(INITIAL_TASKS);

  const toggleDone = (id: string) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, done: !t.done } : t));
  };

  return (
    <div className="p-4 space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-display font-bold text-stone-900">Manutenção</h2>
          <p className="text-xs text-stone-500 font-medium">Cuide do brilho da sua Prata 625</p>
        </div>
        <button className="bg-stone-900 text-white p-3 rounded-2xl shadow-lg">
          <Plus size={24} />
        </button>
      </div>

      <div className="space-y-4">
        {tasks.map((task) => (
          <div key={task.id} className={`bg-white rounded-3xl p-5 flex items-center gap-4 border transition-all ${task.done ? 'opacity-60 border-stone-100 bg-stone-50' : 'border-stone-200 shadow-sm'}`}>
            <div className={`w-12 h-12 flex items-center justify-center rounded-2xl ${task.done ? 'bg-stone-200' : 'bg-stone-100 text-stone-600'}`}>
              <Sparkles size={20} />
            </div>
            <div className="flex-1">
              <h3 className={`font-bold text-sm ${task.done ? 'line-through text-stone-400' : 'text-stone-800'}`}>{task.name}</h3>
              <p className="text-[10px] text-stone-500 uppercase font-semibold">{task.piece}</p>
              <div className="flex items-center gap-3 text-[10px] mt-1 text-stone-400 font-medium">
                <span className="flex items-center gap-1"><Clock size={10} /> {task.frequency}</span>
                <span className="flex items-center gap-1"><Droplets size={10} /> {task.lastDone}</span>
              </div>
            </div>
            <button 
              onClick={() => toggleDone(task.id)}
              className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${task.done ? 'bg-stone-900 text-white' : 'bg-stone-100 text-stone-400'}`}
            >
              <Check size={18} />
            </button>
          </div>
        ))}
      </div>

      <div className="bg-stone-900 text-stone-100 rounded-3xl p-6 space-y-3 relative overflow-hidden">
        <Sparkles className="absolute -top-4 -right-4 text-white/10" size={100} />
        <h4 className="font-display font-bold text-lg">Dica do Especialista</h4>
        <p className="text-xs text-stone-300 leading-relaxed">Evite usar suas pratas 625 ao manusear produtos químicos ou entrar no mar. O sal acelera a oxidação natural da liga.</p>
        <button className="text-xs font-bold text-amber-400 flex items-center gap-1">Saiba mais sobre limpeza <ChevronRight size={14} /></button>
      </div>
    </div>
  );
};

export default RemindersView;
