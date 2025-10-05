export type Language = 'en' | 'tr';

export interface Translations {
  header: {
    generateReport: string;
  };
  timer: {
    sessions: string;
    focusTime: string;
    settings: string;
    workDuration: string;
    shortBreak: string;
    longBreak: string;
    saveSettings: string;
  };
  tasks: {
    title: string;
    addPlaceholder: string;
    addButton: string;
    noTasks: string;
  };
  music: {
    title: string;
    placeholder: string;
    loadButton: string;
    noTrack: string;
    connectPlaylist: string;
  };
  tabs: {
    tasks: string;
    music: string;
  };
  report: {
    title: string;
    completedSessions: string;
    totalFocusTime: string;
    completedTasks: string;
    noTasksCompleted: string;
  };
}

export const translations: Record<Language, Translations> = {
  en: {
    header: {
      generateReport: 'Generate Daily Report',
    },
    timer: {
      sessions: 'Sessions',
      focusTime: 'Focus Time',
      settings: 'Settings',
      workDuration: 'Work Duration',
      shortBreak: 'Short Break',
      longBreak: 'Long Break',
      saveSettings: 'Save Settings',
    },
    tasks: {
      title: 'Tasks',
      addPlaceholder: 'Add new task...',
      addButton: 'Add',
      noTasks: 'No tasks yet. Add one to get started!',
    },
    music: {
      title: 'Focus Music',
      placeholder: 'Spotify playlist URL...',
      loadButton: 'Load',
      noTrack: 'No track loaded',
      connectPlaylist: 'Connect your playlist',
    },
    tabs: {
      tasks: 'Tasks',
      music: 'Music',
    },
    report: {
      title: 'Daily Summary',
      completedSessions: 'Completed Pomodoro Sessions',
      totalFocusTime: 'Total Focus Time',
      completedTasks: 'Completed Tasks',
      noTasksCompleted: 'No tasks completed today',
    },
  },
  tr: {
    header: {
      generateReport: 'Günlük Rapor Oluştur',
    },
    timer: {
      sessions: 'Oturum',
      focusTime: 'Odaklanma',
      settings: 'Ayarlar',
      workDuration: 'Çalışma Süresi',
      shortBreak: 'Kısa Mola',
      longBreak: 'Uzun Mola',
      saveSettings: 'Ayarları Kaydet',
    },
    tasks: {
      title: 'Görevler',
      addPlaceholder: 'Yeni görev ekle...',
      addButton: 'Ekle',
      noTasks: 'Henüz görev yok. Başlamak için bir tane ekle!',
    },
    music: {
      title: 'Odaklanma Müziği',
      placeholder: 'Spotify çalma listesi URL...',
      loadButton: 'Yükle',
      noTrack: 'Parça yüklenmedi',
      connectPlaylist: 'Çalma listeni bağla',
    },
    tabs: {
      tasks: 'Görevler',
      music: 'Müzik',
    },
    report: {
      title: 'Günlük Özet',
      completedSessions: 'Tamamlanan Pomodoro Oturumu',
      totalFocusTime: 'Toplam Odaklanma Süresi',
      completedTasks: 'Tamamlanan Görevler',
      noTasksCompleted: 'Bugün tamamlanan görev yok',
    },
  },
};
