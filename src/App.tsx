import { useState, useEffect } from 'react';
import { Globe } from 'lucide-react';
import PomodoroTimer from './components/PomodoroTimer';
import TaskManager from './components/TaskManager';
import SpotifyPlayer from './components/SpotifyPlayer';
import DailyReport from './components/DailyReport';
import { Language, translations } from './types/language';

type MobileTab = 'tasks' | 'music';

function App() {
  const [language, setLanguage] = useState<Language>('en');
  const [mobileTab, setMobileTab] = useState<MobileTab>('tasks');

  useEffect(() => {
    const savedLanguage = localStorage.getItem('language') as Language;
    if (savedLanguage && (savedLanguage === 'en' || savedLanguage === 'tr')) {
      setLanguage(savedLanguage);
    }
  }, []);

  const toggleLanguage = () => {
    const newLanguage: Language = language === 'en' ? 'tr' : 'en';
    setLanguage(newLanguage);
    localStorage.setItem('language', newLanguage);
  };

  const handleSessionComplete = () => {
    console.log('Pomodoro session completed!');
  };

  const currentTranslations = translations[language];

  return (
    <div className="min-h-screen text-[#EAEAEA] p-4 md:p-6">
      <header className="flex items-center justify-between mb-6 md:mb-8">
        <div className="flex items-center space-x-4">
          <h1 className="text-3xl md:text-4xl font-bold neon-text animate-glow">PomoTune</h1>
          <button
            onClick={toggleLanguage}
            className="flex items-center space-x-2 glass-card px-4 py-2 rounded-lg hover:neon-border transition-all"
          >
            <Globe size={20} className="text-[#00F5D4]" />
            <span className="text-sm font-medium">{language === 'en' ? 'EN' : 'TR'}</span>
          </button>
        </div>
        <DailyReport language={language} translations={currentTranslations} />
      </header>

      <div className="hidden lg:grid lg:grid-cols-[1fr_2fr_1fr] gap-6 h-[calc(100vh-140px)]">
        <div className="flex flex-col h-full">
          <TaskManager language={language} translations={currentTranslations} />
        </div>

        <div className="flex flex-col h-full">
          <PomodoroTimer
            onSessionComplete={handleSessionComplete}
            language={language}
            translations={currentTranslations}
          />
        </div>

        <div className="flex flex-col h-full">
          <SpotifyPlayer language={language} translations={currentTranslations} />
        </div>
      </div>

      <div className="lg:hidden space-y-6">
        <div className="w-full">
          <PomodoroTimer
            onSessionComplete={handleSessionComplete}
            language={language}
            translations={currentTranslations}
          />
        </div>

        <div className="glass-card rounded-t-2xl">
          <div className="flex border-b border-[#00F5D4]/20">
            <button
              onClick={() => setMobileTab('tasks')}
              className={`flex-1 py-4 text-center font-medium transition-all ${
                mobileTab === 'tasks'
                  ? 'text-[#00F5D4] border-b-2 border-[#00F5D4] neon-text'
                  : 'text-gray-400'
              }`}
            >
              {currentTranslations.tabs.tasks}
            </button>
            <button
              onClick={() => setMobileTab('music')}
              className={`flex-1 py-4 text-center font-medium transition-all ${
                mobileTab === 'music'
                  ? 'text-[#00F5D4] border-b-2 border-[#00F5D4] neon-text'
                  : 'text-gray-400'
              }`}
            >
              {currentTranslations.tabs.music}
            </button>
          </div>

          <div className="p-6">
            {mobileTab === 'tasks' && (
              <div className="h-[500px]">
                <TaskManager language={language} translations={currentTranslations} />
              </div>
            )}
            {mobileTab === 'music' && <SpotifyPlayer language={language} translations={currentTranslations} />}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
