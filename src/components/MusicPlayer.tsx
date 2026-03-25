import { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipForward, SkipBack, Volume2, VolumeX } from 'lucide-react';
import { cn } from '@/lib/utils';

const TRACKS = [
  { id: 1, title: "SYS.REQ_01", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3" },
  { id: 2, title: "DATA.CORRUPT_02", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3" },
  { id: 3, title: "VOID.EXEC_03", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3" },
];

export function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  const currentTrack = TRACKS[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(e => console.error("Playback failed", e));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentTrackIndex]);

  const togglePlay = () => setIsPlaying(!isPlaying);
  
  const nextTrack = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
    setIsPlaying(true);
  };

  const prevTrack = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
    setIsPlaying(true);
  };

  const toggleMute = () => {
    if (audioRef.current) {
      audioRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  return (
    <div className="jarring-border-magenta p-6 bg-void relative overflow-hidden group">
      <div className="absolute inset-0 bg-magenta/10 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
      
      <h2 className="font-pixel text-cyan text-sm mb-6 uppercase tracking-widest border-b-4 border-cyan pb-2 glitch">
        <span>AUDIO_STREAM_DECODER</span>
        <span>AUDIO_STREAM_DECODER</span>
        AUDIO_STREAM_DECODER
      </h2>

      <div className="flex items-center justify-between mb-6">
        <div className="flex-1 overflow-hidden">
          <div className={cn("text-magenta font-terminal text-2xl whitespace-nowrap", isPlaying ? "flicker" : "")}>
            &gt; {currentTrack.title}
          </div>
          <div className="text-cyan text-sm font-pixel mt-2">
            {isPlaying ? "[STREAMING_DATA...]" : "[SIG_LOST]"}
          </div>
        </div>
      </div>

      <div className="flex items-center gap-6">
        <button onClick={prevTrack} className="text-cyan hover:text-magenta transition-colors focus:outline-none">
          <SkipBack size={28} />
        </button>
        <button onClick={togglePlay} className="text-cyan hover:text-magenta transition-colors focus:outline-none">
          {isPlaying ? <Pause size={32} /> : <Play size={32} />}
        </button>
        <button onClick={nextTrack} className="text-cyan hover:text-magenta transition-colors focus:outline-none">
          <SkipForward size={28} />
        </button>
        <button onClick={toggleMute} className="ml-auto text-magenta hover:text-cyan transition-colors focus:outline-none">
          {isMuted ? <VolumeX size={24} /> : <Volume2 size={24} />}
        </button>
      </div>

      <audio 
        ref={audioRef} 
        src={currentTrack.url} 
        onEnded={nextTrack}
        className="hidden"
      />
    </div>
  );
}
