import { useState, useEffect, useRef } from 'react';
import { Play, Pause, RotateCcw, Clock, Trophy, Settings } from 'lucide-react';
import type { Language, Translations } from '../types/language';

interface PomodoroTimerProps {
  onSessionComplete: () => void;
  language: Language;
  translations: Translations;
}

export default function PomodoroTimer({ onSessionComplete, language, translations }: PomodoroTimerProps) {
  const [workDuration, setWorkDuration] = useState(25);
  const [minutes, setMinutes] = useState(25);
  const [seconds, setSeconds] = useState(0);
  const [isActive, setIsActive] = useState(false);
  const [totalSessions, setTotalSessions] = useState(0);
  const [totalFocusTime, setTotalFocusTime] = useState(0);
  const [showSettings, setShowSettings] = useState(false);
  const [tempDuration, setTempDuration] = useState(25);
  const intervalRef = useRef<number | null>(null);

  const POMODORO_DURATION = workDuration * 60;
  const progress = ((POMODORO_DURATION - (minutes * 60 + seconds)) / POMODORO_DURATION) * 100;

  useEffect(() => {
    const savedSessions = localStorage.getItem('pomodoroSessions');
    const savedFocusTime = localStorage.getItem('totalFocusTime');
    const savedDuration = localStorage.getItem('workDuration');
    if (savedSessions) setTotalSessions(parseInt(savedSessions));
    if (savedFocusTime) setTotalFocusTime(parseInt(savedFocusTime));
    if (savedDuration) {
      const duration = parseInt(savedDuration);
      setWorkDuration(duration);
      setMinutes(duration);
      setTempDuration(duration);
    }
  }, []);

  useEffect(() => {
    if (isActive) {
      intervalRef.current = window.setInterval(() => {
        if (seconds === 0) {
          if (minutes === 0) {
            setIsActive(false);
            const newSessions = totalSessions + 1;
            const newFocusTime = totalFocusTime + workDuration;
            setTotalSessions(newSessions);
            setTotalFocusTime(newFocusTime);
            localStorage.setItem('pomodoroSessions', newSessions.toString());
            localStorage.setItem('totalFocusTime', newFocusTime.toString());
            onSessionComplete();
            setMinutes(workDuration);
          } else {
            setMinutes(minutes - 1);
            setSeconds(59);
          }
        } else {
          setSeconds(seconds - 1);
        }
      }, 1000);
    } else if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isActive, minutes, seconds, totalSessions, totalFocusTime, workDuration, onSessionComplete]);

  const toggleTimer = () => {
    setIsActive(!isActive);
  };

  const resetTimer = () => {
    setIsActive(false);
    setMinutes(workDuration);
    setSeconds(0);
  };

  const saveSettings = () => {
    setWorkDuration(tempDuration);
    setMinutes(tempDuration);
    setSeconds(0);
    setIsActive(false);
    localStorage.setItem('workDuration', tempDuration.toString());
    setShowSettings(false);
  };

  const formatTime = (min: number, sec: number) => {
    return `${min.toString().padStart(2, '0')}:${sec.toString().padStart(2, '0')}`;
  };

  const formatTotalTime = (mins: number) => {
    const hours = Math.floor(mins / 60);
    const remainingMins = mins % 60;
    if (hours > 0) {
      return `${hours}h ${remainingMins}m`;
    }
    return `${remainingMins}m`;
  };

  return (
    <div className="glass-card rounded-2xl p-8 h-full flex flex-col justify-center relative">
      <button
        onClick={() => setShowSettings(!showSettings)}
        className="absolute top-6 right-6 text-[#00F5D4] hover:text-[#00D4B8] transition-colors neon-text"
      >
        <Settings size={24} />
      </button>

      {showSettings && (
        <div className="absolute top-20 right-6 glass-card rounded-xl p-6 z-10 w-64 neon-border">
          <h3 className="text-[#EAEAEA] font-semibold mb-4">{translations.timer.settings}</h3>
          <div className="space-y-4">
            <div>
              <label className="text-sm text-gray-400 block mb-2">{translations.timer.workDuration} (min)</label>
              <input
                type="number"
                min="1"
                max="60"
                value={tempDuration}
                onChange={(e) => setTempDuration(parseInt(e.target.value) || 25)}
                className="w-full bg-[#1A1D23] text-[#EAEAEA] px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#00F5D4]"
              />
            </div>
            <button
              onClick={saveSettings}
              className="w-full neon-button bg-[#00F5D4] hover:bg-[#00D4B8] text-[#1A1D23] px-4 py-2 rounded-lg font-medium transition-colors"
            >
              {translations.timer.saveSettings}
            </button>
          </div>
        </div>
      )}

      <div className="flex flex-col items-center space-y-8">
        <div className="relative w-64 h-64 animate-pulse-neon">
          <svg className="transform -rotate-90 w-64 h-64">
            <circle
              cx="128"
              cy="128"
              r="116"
              stroke="#1A1D23"
              strokeWidth="12"
              fill="none"
            />
            <circle
              cx="128"
              cy="128"
              r="116"
              stroke="url(#neonGradient)"
              strokeWidth="12"
              fill="none"
              strokeDasharray={`${2 * Math.PI * 116}`}
              strokeDashoffset={`${2 * Math.PI * 116 * (1 - progress / 100)}`}
              strokeLinecap="round"
              className="transition-all duration-1000"
            />
            <defs>
              <linearGradient id="neonGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#00F5D4" />
                <stop offset="100%" stopColor="#00D4B8" />
              </linearGradient>
            </defs>
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-6xl font-bold text-[#EAEAEA] animate-glow">
              {formatTime(minutes, seconds)}
            </span>
          </div>
        </div>

        <div className="flex items-center space-x-4">
          <button
            onClick={toggleTimer}
            className="neon-button bg-[#00F5D4] hover:bg-[#00D4B8] text-[#1A1D23] p-4 rounded-full transition-colors"
          >
            {isActive ? <Pause size={28} /> : <Play size={28} />}
          </button>
          <button
            onClick={resetTimer}
            className="neon-border bg-transparent hover:bg-[#00F5D4]/10 text-[#EAEAEA] p-4 rounded-full transition-colors"
          >
            <RotateCcw size={28} />
          </button>
        </div>

        <div className="grid grid-cols-2 gap-8 w-full mt-6">
          <div className="flex flex-col items-center space-y-2">
            <div className="flex items-center space-x-2 text-[#00F5D4]">
              <Trophy size={24} />
              <span className="text-sm font-medium">{translations.timer.sessions}</span>
            </div>
            <span className="text-3xl font-bold text-[#EAEAEA]">{totalSessions}</span>
          </div>
          <div className="flex flex-col items-center space-y-2">
            <div className="flex items-center space-x-2 text-[#00F5D4]">
              <Clock size={24} />
              <span className="text-sm font-medium">{translations.timer.focusTime}</span>
            </div>
            <span className="text-3xl font-bold text-[#EAEAEA]">
              {formatTotalTime(totalFocusTime)}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
