import { useState, useEffect } from 'react';
import { Plus, GripVertical, Check } from 'lucide-react';
import type { Language, Translations } from '../types/language';

interface Task {
  id: string;
  text: string;
  completed: boolean;
}

interface TaskManagerProps {
  language: Language;
  translations: Translations;
}

export default function TaskManager({ language, translations }: TaskManagerProps) {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [newTask, setNewTask] = useState('');
  const [draggedTask, setDraggedTask] = useState<string | null>(null);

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
    if (newTask.trim()) {
      const task: Task = {
        id: Date.now().toString(),
        text: newTask.trim(),
        completed: false,
      };
      setTasks([...tasks, task]);
      setNewTask('');
    }
  };

  const toggleTask = (id: string) => {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  const handleDragStart = (id: string) => {
    setDraggedTask(id);
  };

  const handleDragOver = (e: React.DragEvent, id: string) => {
    e.preventDefault();
    if (draggedTask && draggedTask !== id) {
      const draggedIndex = tasks.findIndex(t => t.id === draggedTask);
      const targetIndex = tasks.findIndex(t => t.id === id);
      const newTasks = [...tasks];
      const [removed] = newTasks.splice(draggedIndex, 1);
      newTasks.splice(targetIndex, 0, removed);
      setTasks(newTasks);
    }
  };

  const handleDragEnd = () => {
    setDraggedTask(null);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      addTask();
    }
  };

  return (
    <div className="glass-card rounded-2xl p-6 h-full flex flex-col">
      <h2 className="text-2xl font-bold text-[#EAEAEA] mb-6 neon-text">{translations.tasks.title}</h2>

      <div className="flex space-x-2 mb-6">
        <input
          type="text"
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder={translations.tasks.addPlaceholder}
          className="flex-1 bg-[#1A1D23] text-[#EAEAEA] px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#00F5D4] placeholder-gray-500 border border-transparent focus:border-[#00F5D4]"
        />
        <button
          onClick={addTask}
          className="neon-button bg-[#00F5D4] hover:bg-[#00D4B8] text-[#1A1D23] px-6 py-3 rounded-lg font-medium transition-colors flex items-center space-x-2"
        >
          <Plus size={20} />
          <span>{translations.tasks.addButton}</span>
        </button>
      </div>

      <div className="flex-1 overflow-y-auto space-y-2 custom-scrollbar">
        {tasks.length === 0 ? (
          <p className="text-gray-500 text-center py-8">{translations.tasks.noTasks}</p>
        ) : (
          tasks.map(task => (
            <div
              key={task.id}
              draggable
              onDragStart={() => handleDragStart(task.id)}
              onDragOver={(e) => handleDragOver(e, task.id)}
              onDragEnd={handleDragEnd}
              className={`flex items-center space-x-3 bg-[#1A1D23] p-4 rounded-lg cursor-move hover:bg-[#1F2429] hover:neon-border transition-all ${
                task.completed ? 'opacity-60' : ''
              }`}
            >
              <GripVertical size={20} className="text-gray-600 flex-shrink-0" />
              <button
                onClick={() => toggleTask(task.id)}
                className={`flex-shrink-0 w-6 h-6 rounded border-2 flex items-center justify-center transition-all ${
                  task.completed
                    ? 'bg-[#00F5D4] border-[#00F5D4] shadow-[0_0_10px_rgba(0,245,212,0.5)]'
                    : 'border-gray-600 hover:border-[#00F5D4]'
                }`}
              >
                {task.completed && <Check size={16} className="text-[#1A1D23]" />}
              </button>
              <span
                className={`flex-1 text-[#EAEAEA] ${
                  task.completed ? 'line-through text-gray-500' : ''
                }`}
              >
                {task.text}
              </span>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
