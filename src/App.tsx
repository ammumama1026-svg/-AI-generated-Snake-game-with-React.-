import { MusicPlayer } from './components/MusicPlayer';
import { SnakeGame } from './components/SnakeGame';

export default function App() {
  return (
    <div className="min-h-screen w-full scanlines relative flex flex-col">
      <div className="static-noise"></div>
      
      <header className="w-full p-6 border-b-4 border-magenta flex justify-between items-center z-10 bg-void">
        <h1 className="font-pixel text-cyan text-2xl tracking-widest glitch">
          <span>NEON_SERPENT_OS</span>
          <span>NEON_SERPENT_OS</span>
          NEON_SERPENT_OS
        </h1>
        <div className="font-terminal text-magenta text-xl animate-pulse">
          SYS.VER_1.0.0_BETA
        </div>
      </header>

      <main className="flex-1 w-full max-w-7xl mx-auto p-8 grid grid-cols-1 lg:grid-cols-12 gap-12 z-10">
        
        {/* Left Sidebar - Info / Stats */}
        <div className="lg:col-span-4 flex flex-col gap-10">
          <div className="jarring-border p-6 bg-void">
            <h3 className="font-pixel text-sm text-magenta mb-4 glitch">
              <span>SYS_DIAGNOSTICS</span>
              <span>SYS_DIAGNOSTICS</span>
              SYS_DIAGNOSTICS
            </h3>
            <ul className="font-terminal text-cyan text-lg space-y-2">
              <li>CPU_LOAD: [||||||||--] 0x52</li>
              <li>MEM_ALLOC: 0x00F4A2</li>
              <li>NET_UPLINK: SECURE</li>
              <li className="text-magenta flicker mt-4">WARNING: DATA_CORRUPTION_DETECTED</li>
            </ul>
          </div>
          
          <MusicPlayer />
        </div>

        {/* Center - Game */}
        <div className="lg:col-span-8 flex items-center justify-center">
          <SnakeGame />
        </div>

      </main>
      
      <footer className="w-full p-4 border-t-4 border-cyan text-center z-10 bg-void">
        <span className="font-terminal text-magenta text-sm">
          (C) 2026 CYBER_DYNAMICS_CORP. // END_OF_LINE
        </span>
      </footer>
    </div>
  );
}
