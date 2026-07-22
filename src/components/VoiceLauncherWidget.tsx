import React from 'react';
import { Mic, Volume2 } from 'lucide-react';

interface VoiceLauncherWidgetProps {
  onOpenVoiceAgent: () => void;
}

export const VoiceLauncherWidget: React.FC<VoiceLauncherWidgetProps> = ({ onOpenVoiceAgent }) => {
  return (
    <div className="fixed bottom-6 left-6 z-40">
      <button
        onClick={onOpenVoiceAgent}
        className="relative group bg-gradient-to-r from-rose-600 to-pink-600 hover:from-rose-500 hover:to-pink-500 text-white p-3.5 rounded-full shadow-2xl hover:shadow-rose-900/50 transition-all duration-300 hover:scale-105 flex items-center gap-2.5 border-2 border-white/80"
        title="Active Interactive Voice Agent - Tap to Talk"
      >
        <div className="relative flex items-center justify-center">
          <Mic className="w-6 h-6 animate-pulse text-white" />
          <span className="absolute -top-1 -right-1 w-3 h-3 bg-emerald-400 rounded-full border-2 border-rose-600 animate-ping"></span>
        </div>
        
        <div className="hidden sm:flex flex-col text-left pr-1">
          <span className="font-extrabold text-[11px] uppercase tracking-wider leading-none text-rose-100">
            Interactive Voice
          </span>
          <span className="text-[10px] text-white/90 font-medium leading-tight">
            Ask Nurse AI
          </span>
        </div>

        {/* Pulse aura */}
        <span className="absolute inset-0 rounded-full bg-rose-500/20 animate-ping pointer-events-none"></span>
      </button>
    </div>
  );
};
