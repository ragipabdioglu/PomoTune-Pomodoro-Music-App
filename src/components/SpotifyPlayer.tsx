import { useState } from 'react';
import { Play, Pause, SkipBack, SkipForward, Music } from 'lucide-react';
import type { Language, Translations } from '../types/language';

interface SpotifyPlayerProps {
  language: Language;
  translations: Translations;
}

export default function SpotifyPlayer({ language, translations }: SpotifyPlayerProps) {
  const [playlistUrl, setPlaylistUrl] = useState('');
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTrack, setCurrentTrack] = useState({
    title: translations.music.noTrack,
    artist: translations.music.connectPlaylist,
    cover: ''
  });

  const loadPlaylist = () => {
    if (playlistUrl.trim()) {
      setCurrentTrack({
        title: 'Focus Flow',
        artist: 'Productivity Beats',
        cover: ''
      });
      localStorage.setItem('spotifyPlaylist', playlistUrl);
    }
  };

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      loadPlaylist();
    }
  };

  return (
    <div className="glass-card rounded-2xl p-6">
      <h2 className="text-xl font-bold text-[#EAEAEA] mb-4 neon-text">{translations.music.title}</h2>

      <div className="space-y-4">
        <div className="flex space-x-2">
          <input
            type="text"
            value={playlistUrl}
            onChange={(e) => setPlaylistUrl(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder={translations.music.placeholder}
            className="flex-1 bg-[#1A1D23] text-[#EAEAEA] px-3 py-2 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#00F5D4] placeholder-gray-500 border border-transparent focus:border-[#00F5D4]"
          />
          <button
            onClick={loadPlaylist}
            className="neon-button bg-[#00F5D4] hover:bg-[#00D4B8] text-[#1A1D23] px-4 py-2 rounded-lg font-medium text-sm transition-colors whitespace-nowrap"
          >
            {translations.music.loadButton}
          </button>
        </div>

        <div className="bg-[#1A1D23] rounded-lg p-4 neon-border">
          <div className="flex items-center space-x-4 mb-4">
            <div className="w-16 h-16 bg-[#252A34] rounded-lg flex items-center justify-center flex-shrink-0 neon-glow">
              <Music size={32} className="text-[#00F5D4]" />
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="text-[#EAEAEA] font-semibold truncate">{currentTrack.title}</h3>
              <p className="text-gray-400 text-sm truncate">{currentTrack.artist}</p>
            </div>
          </div>

          <div className="flex items-center justify-center space-x-4">
            <button className="text-[#EAEAEA] hover:text-[#00F5D4] transition-colors">
              <SkipBack size={24} />
            </button>
            <button
              onClick={togglePlay}
              className="neon-button bg-[#00F5D4] hover:bg-[#00D4B8] text-[#1A1D23] p-3 rounded-full transition-colors"
            >
              {isPlaying ? <Pause size={24} /> : <Play size={24} />}
            </button>
            <button className="text-[#EAEAEA] hover:text-[#00F5D4] transition-colors">
              <SkipForward size={24} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
