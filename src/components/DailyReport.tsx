import { Download } from 'lucide-react';
import type { Language, Translations } from '../types/language';

interface Task {
  id: string;
  text: string;
  completed: boolean;
}

interface DailyReportProps {
  language: Language;
  translations: Translations;
}

export default function DailyReport({ language, translations }: DailyReportProps) {
  const generateReport = () => {
    const canvas = document.createElement('canvas');
    canvas.width = 1200;
    canvas.height = 1600;
    const ctx = canvas.getContext('2d');

    if (!ctx) return;

    const gradient = ctx.createLinearGradient(0, 0, 1200, 1600);
    gradient.addColorStop(0, '#0a0e17');
    gradient.addColorStop(0.5, '#1a1d23');
    gradient.addColorStop(1, '#0f1419');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = '#00F5D4';
    ctx.font = 'bold 64px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.shadowColor = 'rgba(0, 245, 212, 0.8)';
    ctx.shadowBlur = 20;
    ctx.fillText(translations.report.title, 600, 120);
    ctx.shadowBlur = 0;

    const today = new Date().toLocaleDateString(language === 'tr' ? 'tr-TR' : 'en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
    ctx.fillStyle = '#EAEAEA';
    ctx.font = '32px Inter, sans-serif';
    ctx.fillText(today, 600, 180);

    const sessions = parseInt(localStorage.getItem('pomodoroSessions') || '0');
    const totalTime = parseInt(localStorage.getItem('totalFocusTime') || '0');
    const hours = Math.floor(totalTime / 60);
    const minutes = totalTime % 60;
    const timeString = hours > 0 ? `${hours}h ${minutes}m` : `${minutes}m`;

    ctx.fillStyle = 'rgba(37, 42, 52, 0.6)';
    ctx.fillRect(100, 250, 1000, 180);
    ctx.strokeStyle = '#00F5D4';
    ctx.lineWidth = 2;
    ctx.shadowColor = 'rgba(0, 245, 212, 0.5)';
    ctx.shadowBlur = 10;
    ctx.strokeRect(100, 250, 1000, 180);
    ctx.shadowBlur = 0;

    ctx.fillStyle = '#00F5D4';
    ctx.font = 'bold 48px Inter, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText(`${sessions}`, 150, 330);
    ctx.fillStyle = '#EAEAEA';
    ctx.font = '28px Inter, sans-serif';
    ctx.fillText(translations.report.completedSessions, 150, 380);

    ctx.fillStyle = 'rgba(37, 42, 52, 0.6)';
    ctx.fillRect(100, 460, 1000, 180);
    ctx.strokeStyle = '#00F5D4';
    ctx.lineWidth = 2;
    ctx.shadowColor = 'rgba(0, 245, 212, 0.5)';
    ctx.shadowBlur = 10;
    ctx.strokeRect(100, 460, 1000, 180);
    ctx.shadowBlur = 0;

    ctx.fillStyle = '#00F5D4';
    ctx.font = 'bold 48px Inter, sans-serif';
    ctx.fillText(timeString, 150, 540);
    ctx.fillStyle = '#EAEAEA';
    ctx.font = '28px Inter, sans-serif';
    ctx.fillText(translations.report.totalFocusTime, 150, 590);

    ctx.fillStyle = '#EAEAEA';
    ctx.font = 'bold 36px Inter, sans-serif';
    ctx.fillText(translations.report.completedTasks, 150, 710);

    const tasksString = localStorage.getItem('tasks');
    const tasks: Task[] = tasksString ? JSON.parse(tasksString) : [];
    const completedTasks = tasks.filter(t => t.completed);

    let yPos = 770;
    if (completedTasks.length === 0) {
      ctx.fillStyle = '#6B7280';
      ctx.font = '24px Inter, sans-serif';
      ctx.fillText(translations.report.noTasksCompleted, 150, yPos);
    } else {
      completedTasks.slice(0, 10).forEach((task) => {
        ctx.fillStyle = '#00F5D4';
        ctx.font = '32px Inter, sans-serif';
        ctx.shadowColor = 'rgba(0, 245, 212, 0.5)';
        ctx.shadowBlur = 10;
        ctx.fillText('✓', 150, yPos);
        ctx.shadowBlur = 0;
        ctx.fillStyle = '#EAEAEA';
        ctx.font = '24px Inter, sans-serif';
        const taskText = task.text.length > 60 ? task.text.substring(0, 60) + '...' : task.text;
        ctx.fillText(taskText, 200, yPos);
        yPos += 50;
      });
    }

    ctx.fillStyle = '#6B7280';
    ctx.font = '24px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('pomotune.online', 600, canvas.height - 60);

    canvas.toBlob((blob) => {
      if (blob) {
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `pomotune-report-${new Date().toISOString().split('T')[0]}.png`;
        a.click();
        URL.revokeObjectURL(url);
      }
    });
  };

  return (
    <button
      onClick={generateReport}
      className="neon-button bg-[#00F5D4] hover:bg-[#00D4B8] text-[#1A1D23] px-6 py-3 rounded-lg font-medium transition-colors flex items-center space-x-2"
    >
      <Download size={20} />
      <span>{translations.header.generateReport}</span>
    </button>
  );
}
