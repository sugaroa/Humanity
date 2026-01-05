
import React, { useState, useRef, useEffect } from 'react';

const MusicPlayer: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const audioUrl = "https://www.dropbox.com/scl/fi/kkmnrx6a0jeuxubemp7zr/31.6s-Recording-Dec-23-10-08-AM-Cover-?rlkey=ufxra0717mn3peowmb8xlsnvy&st=veu26d7m&raw=1";

  const toggleMusic = () => {
    if (!audioRef.current) return;
    
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play().catch(error => {
        console.error("Audio playback failed:", error);
      });
    }
    setIsPlaying(!isPlaying);
  };

  return (
    <div className="fixed bottom-8 left-8 z-[1000] group">
      <audio 
        ref={audioRef} 
        src={audioUrl} 
        loop 
        preload="auto"
      />
      <button
        onClick={toggleMusic}
        aria-label="Toggle Background Music"
        className={`w-14 h-14 flex items-center justify-center rounded-none border shadow-2xl transition-all duration-500 ${
          isPlaying 
            ? 'bg-blue-600 border-blue-400 text-white animate-pulse' 
            : 'bg-black/80 border-blue-900/50 text-blue-500 grayscale opacity-40'
        } hover:scale-105 active:scale-95`}
      >
        <div className="flex flex-col items-center gap-1">
           <span className="text-xl leading-none">
             {isPlaying ? '📡' : '🔇'}
           </span>
           <span className="mono text-[6px] tracking-tighter">COMMS</span>
        </div>
      </button>
      
      <div className="absolute left-full ml-4 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap px-3 py-1 bg-blue-900 text-white mono text-[10px] font-bold uppercase tracking-widest border border-blue-500">
        {isPlaying ? 'SILENCE COMMS' : 'INITIATE AUDIO FEED'}
      </div>
    </div>
  );
};

export default MusicPlayer;
