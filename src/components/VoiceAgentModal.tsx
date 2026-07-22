import React, { useState, useEffect, useRef } from 'react';
import { 
  X, 
  Mic, 
  MicOff, 
  Volume2, 
  VolumeX, 
  Sparkles, 
  Send, 
  Phone, 
  Calendar, 
  RefreshCw, 
  AlertCircle,
  MessageCircle,
  Radio
} from 'lucide-react';
import { COMPANY_INFO } from '../data/mockData';

interface VoiceAgentModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenBooking: (category?: string) => void;
}

export const VoiceAgentModal: React.FC<VoiceAgentModalProps> = ({
  isOpen,
  onClose,
  onOpenBooking,
}) => {
  const [isListening, setIsListening] = useState<boolean>(false);
  const [isThinking, setIsThinking] = useState<boolean>(false);
  const [isSpeaking, setIsSpeaking] = useState<boolean>(false);
  const [autoListenMode, setAutoListenMode] = useState<boolean>(true);
  const [transcript, setTranscript] = useState<string>('');
  const [textInput, setTextInput] = useState<string>('');
  const [speechError, setSpeechError] = useState<string | null>(null);
  
  // History of spoken turns
  const [conversation, setConversation] = useState<Array<{
    sender: 'user' | 'agent';
    text: string;
    timestamp: string;
  }>>([
    {
      sender: 'agent',
      text: "Hello! I am Healthopedia's Interactive Voice Nurse. How can I assist you with elderly care, caregiving training, or mobile healthcare in Akure today?",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);

  const recognitionRef = useRef<any>(null);
  const currentAudioRef = useRef<HTMLAudioElement | null>(null);
  const chatBottomRef = useRef<HTMLDivElement>(null);

  // Auto-scroll chat window
  useEffect(() => {
    chatBottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [conversation, isListening, isThinking, isSpeaking]);

  // Initialize Speech Recognition on Mount / Modal Open
  useEffect(() => {
    if (!isOpen) {
      stopAllAudioAndListening();
      return;
    }

    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    
    if (SpeechRecognition) {
      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = true;
      recognition.lang = 'en-US';

      recognition.onstart = () => {
        setIsListening(true);
        setSpeechError(null);
      };

      recognition.onresult = (event: any) => {
        let currentText = '';
        for (let i = event.resultIndex; i < event.results.length; i++) {
          currentText += event.results[i][0].transcript;
        }
        setTranscript(currentText);

        if (event.results[0].isFinal) {
          const finalPrompt = currentText.trim();
          if (finalPrompt) {
            handleUserQuery(finalPrompt);
          }
        }
      };

      recognition.onerror = (event: any) => {
        console.warn('Speech recognition error:', event.error);
        setIsListening(false);
        if (event.error === 'not-allowed') {
          setSpeechError('Microphone permission was denied. You can type below or allow microphone access.');
        } else if (event.error === 'no-speech') {
          // silently handle no speech
        } else {
          setSpeechError(`Voice error: ${event.error}`);
        }
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognitionRef.current = recognition;
    } else {
      setSpeechError('Speech recognition is not natively supported in this browser window. You can type or use button options.');
    }

    return () => {
      stopAllAudioAndListening();
    };
  }, [isOpen]);

  const stopAllAudioAndListening = () => {
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch (e) {}
    }
    if (currentAudioRef.current) {
      currentAudioRef.current.pause();
      currentAudioRef.current = null;
    }
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsListening(false);
    setIsSpeaking(false);
    setIsThinking(false);
  };

  const startListening = () => {
    stopAllAudioAndListening();
    setTranscript('');
    setSpeechError(null);

    if (recognitionRef.current) {
      try {
        recognitionRef.current.start();
      } catch (err) {
        console.error('Error starting recognition:', err);
      }
    } else {
      setSpeechError('Microphone not supported on this browser. Please type your query below.');
    }
  };

  const stopListening = () => {
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch (e) {}
    }
    setIsListening(false);
  };

  const handleUserQuery = async (queryText: string) => {
    if (!queryText.trim()) return;

    stopAllAudioAndListening();
    const userMessage = queryText.trim();
    setTranscript('');
    setTextInput('');

    // Add user message to conversation
    setConversation(prev => [
      ...prev,
      {
        sender: 'user',
        text: userMessage,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
    ]);

    setIsThinking(true);

    try {
      // Call Gemini API server endpoint with isVoice: true for short spoken response
      const res = await fetch('/api/gemini/care-assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: userMessage,
          isVoice: true
        })
      });

      const data = await res.json();
      const replyText = data.reply || data.fallbackReply || "Thank you. For immediate care in Akure, please call us on 08062244744.";

      setIsThinking(false);

      // Add agent reply
      setConversation(prev => [
        ...prev,
        {
          sender: 'agent',
          text: replyText,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);

      // Read reply aloud
      speakReply(replyText);

    } catch (err) {
      console.error('Voice Assistant Query Error:', err);
      setIsThinking(false);
      const errorReply = "I am having trouble connecting right now. Please call our Akure care desk directly on 08062244744.";
      setConversation(prev => [
        ...prev,
        {
          sender: 'agent',
          text: errorReply,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
      speakReply(errorReply);
    }
  };

  const speakReply = async (text: string) => {
    setIsSpeaking(true);

    // Try server-side Gemini TTS first
    try {
      const ttsRes = await fetch('/api/gemini/tts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text })
      });

      if (ttsRes.ok) {
        const data = await ttsRes.json();
        if (data.audio) {
          const audio = new Audio(`data:${data.mimeType || 'audio/wav'};base64,${data.audio}`);
          currentAudioRef.current = audio;

          audio.onended = () => {
            setIsSpeaking(false);
            if (autoListenMode && isOpen) {
              setTimeout(() => {
                startListening();
              }, 600);
            }
          };

          audio.onerror = () => {
            fallbackWebSpeechTTS(text);
          };

          await audio.play();
          return;
        }
      }
    } catch (e) {
      console.warn('Server TTS unavailable, using Web Speech API synthesis:', e);
    }

    // Fallback to Browser SpeechSynthesis API
    fallbackWebSpeechTTS(text);
  };

  const fallbackWebSpeechTTS = (text: string) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 1.0;
      utterance.pitch = 1.0;
      
      utterance.onend = () => {
        setIsSpeaking(false);
        if (autoListenMode && isOpen) {
          setTimeout(() => {
            startListening();
          }, 600);
        }
      };

      utterance.onerror = () => {
        setIsSpeaking(false);
      };

      window.speechSynthesis.speak(utterance);
    } else {
      setIsSpeaking(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/85 backdrop-blur-md">
      <div className="relative w-full max-w-2xl bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh] text-slate-100 animate-in zoom-in-95 duration-200">
        
        {/* Header Bar */}
        <div className="p-4 sm:p-5 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className={`w-11 h-11 rounded-2xl flex items-center justify-center border transition-all ${
                isSpeaking 
                  ? 'bg-emerald-500/20 border-emerald-400 text-emerald-400 animate-pulse' 
                  : isListening 
                  ? 'bg-rose-500/20 border-rose-400 text-rose-400 animate-pulse'
                  : 'bg-emerald-950 border-emerald-800 text-emerald-400'
              }`}>
                <Mic className="w-6 h-6" />
              </div>
              <span className={`absolute -bottom-1 -right-1 w-3.5 h-3.5 rounded-full border-2 border-slate-950 ${
                isSpeaking ? 'bg-emerald-400' : isListening ? 'bg-rose-500' : 'bg-slate-500'
              }`}></span>
            </div>

            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-bold text-sm sm:text-base text-white">Healthopedia Voice Agent</h3>
                <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full bg-emerald-950 border border-emerald-800 text-emerald-300">
                  LIVE VOICE
                </span>
              </div>
              <p className="text-[11px] text-slate-400">
                {isSpeaking ? 'Agent is speaking...' : isListening ? 'Listening for your voice...' : isThinking ? 'Processing query...' : 'Tap mic to talk or choose a quick prompt'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setAutoListenMode(!autoListenMode)}
              title={autoListenMode ? "Auto-listen enabled" : "Auto-listen disabled"}
              className={`text-xs px-2.5 py-1.5 rounded-xl border flex items-center gap-1.5 transition-colors ${
                autoListenMode 
                  ? 'bg-emerald-950 border-emerald-800 text-emerald-300' 
                  : 'bg-slate-800 border-slate-700 text-slate-400'
              }`}
            >
              <Radio className={`w-3.5 h-3.5 ${autoListenMode ? 'animate-pulse text-emerald-400' : ''}`} />
              <span className="hidden sm:inline">Hands-free</span>
            </button>

            <button
              onClick={onClose}
              className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Central Audio Wave Visualizer Stage */}
        <div className="bg-gradient-to-b from-slate-950 to-slate-900 p-6 border-b border-slate-800 flex flex-col items-center justify-center text-center space-y-4">
          
          {/* Animated Halo & Pulsing Orb */}
          <div className="relative flex items-center justify-center my-2">
            <div className={`absolute w-32 h-32 rounded-full transition-all duration-500 ${
              isSpeaking 
                ? 'bg-emerald-500/20 blur-xl scale-125 animate-ping' 
                : isListening 
                ? 'bg-rose-500/20 blur-xl scale-125 animate-ping' 
                : isThinking 
                ? 'bg-cyan-500/20 blur-xl scale-110 animate-pulse'
                : 'bg-emerald-900/10 blur-md'
            }`}></div>

            <button
              onClick={isListening ? stopListening : startListening}
              className={`relative z-10 w-24 h-24 rounded-full flex flex-col items-center justify-center shadow-2xl transition-all duration-300 ${
                isSpeaking
                  ? 'bg-gradient-to-br from-emerald-600 to-teal-700 ring-4 ring-emerald-400/50 text-white scale-105'
                  : isListening
                  ? 'bg-gradient-to-br from-rose-600 to-red-700 ring-4 ring-rose-400/50 text-white scale-110'
                  : isThinking
                  ? 'bg-gradient-to-br from-cyan-700 to-blue-800 ring-4 ring-cyan-400/50 text-white animate-pulse'
                  : 'bg-slate-800 hover:bg-emerald-600 border border-slate-700 text-emerald-400 hover:text-white'
              }`}
            >
              {isThinking ? (
                <RefreshCw className="w-8 h-8 animate-spin" />
              ) : isSpeaking ? (
                <Volume2 className="w-8 h-8 animate-bounce" />
              ) : isListening ? (
                <Mic className="w-8 h-8 animate-pulse" />
              ) : (
                <Mic className="w-8 h-8" />
              )}
              <span className="text-[10px] font-bold uppercase mt-1 tracking-wider">
                {isSpeaking ? 'Speaking' : isListening ? 'Listening' : isThinking ? 'Thinking' : 'Tap to Talk'}
              </span>
            </button>
          </div>

          {/* Sound Wave Bars Animation */}
          <div className="flex items-center justify-center gap-1.5 h-6">
            {[40, 70, 30, 90, 60, 100, 50, 80, 40].map((h, i) => (
              <span
                key={i}
                style={{ height: (isSpeaking || isListening) ? `${Math.max(15, Math.floor(h * Math.random()))}%` : '20%' }}
                className={`w-1 rounded-full transition-all duration-150 ${
                  isSpeaking ? 'bg-emerald-400' : isListening ? 'bg-rose-400' : 'bg-slate-700'
                }`}
              ></span>
            ))}
          </div>

          {/* Live Transcript / Speech Indicator */}
          <div className="w-full max-w-lg min-h-[36px] bg-slate-950/80 border border-slate-800 rounded-2xl p-2.5 px-4 text-xs flex items-center justify-center">
            {transcript ? (
              <p className="text-emerald-300 italic font-medium">"{transcript}"</p>
            ) : isListening ? (
              <p className="text-rose-400 font-medium animate-pulse">Speak into your microphone now...</p>
            ) : isSpeaking ? (
              <p className="text-emerald-400 font-medium">Agent response playing aloud...</p>
            ) : isThinking ? (
              <p className="text-cyan-400 font-medium">Consulting Healthopedia Akure Care Database...</p>
            ) : (
              <p className="text-slate-400">Tap the central button or click a topic below to start talking.</p>
            )}
          </div>

          {speechError && (
            <div className="flex items-center gap-2 text-rose-400 bg-rose-950/50 border border-rose-800 p-2 px-3 rounded-xl text-[11px]">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{speechError}</span>
            </div>
          )}
        </div>

        {/* Scrollable Conversation Stream */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-slate-900/50 max-h-[220px]">
          {conversation.map((msg, index) => (
            <div
              key={index}
              className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
            >
              <div className={`max-w-[85%] p-3 rounded-2xl text-xs sm:text-sm leading-relaxed space-y-1 ${
                msg.sender === 'user'
                  ? 'bg-emerald-600 text-white rounded-br-none'
                  : 'bg-slate-800 border border-slate-700 text-slate-200 rounded-bl-none'
              }`}>
                <p>{msg.text}</p>
                <div className={`text-[10px] text-right ${msg.sender === 'user' ? 'text-emerald-200' : 'text-slate-400'}`}>
                  {msg.timestamp}
                </div>
              </div>
            </div>
          ))}
          <div ref={chatBottomRef} />
        </div>

        {/* Quick Voice Prompt Pills */}
        <div className="p-3 bg-slate-950 border-t border-slate-800 overflow-x-auto whitespace-nowrap scrollbar-none flex items-center gap-2">
          <span className="text-[10px] font-bold uppercase text-slate-500 shrink-0">Voice Prompts:</span>
          {[
            "Tell me about elderly care home in Akure",
            "What courses are at the Caregiving Academy?",
            "How do I book an in-home caregiver?",
            "How do I order home blood lab tests?"
          ].map((prompt, i) => (
            <button
              key={i}
              onClick={() => handleUserQuery(prompt)}
              className="text-[11px] bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-emerald-500/50 text-slate-300 hover:text-emerald-300 px-3 py-1.5 rounded-full shrink-0 transition-colors"
            >
              "{prompt}"
            </button>
          ))}
        </div>

        {/* Text Input & Quick Action Controls */}
        <div className="p-4 bg-slate-950 border-t border-slate-800 space-y-3">
          
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleUserQuery(textInput);
            }}
            className="flex items-center gap-2"
          >
            <input
              type="text"
              placeholder="Or type your message here..."
              value={textInput}
              onChange={(e) => setTextInput(e.target.value)}
              className="flex-1 bg-slate-900 border border-slate-800 text-slate-100 rounded-xl px-4 py-2.5 text-xs focus:ring-2 focus:ring-emerald-500 outline-none"
            />
            <button
              type="submit"
              disabled={!textInput.trim() || isThinking}
              className="bg-emerald-600 hover:bg-emerald-500 text-white p-2.5 rounded-xl text-xs font-bold transition-all disabled:opacity-50 flex items-center gap-1 shrink-0"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>

          {/* Action Links */}
          <div className="flex flex-wrap items-center justify-between gap-2 pt-1 border-t border-slate-900 text-xs">
            <div className="flex items-center gap-2">
              <a
                href={`tel:${COMPANY_INFO.primaryPhone}`}
                className="bg-emerald-950/80 hover:bg-emerald-900 border border-emerald-800 text-emerald-300 px-3 py-1.5 rounded-xl flex items-center gap-1.5 text-[11px] font-bold"
              >
                <Phone className="w-3.5 h-3.5 text-emerald-400" />
                <span>Call 08062244744</span>
              </a>

              <a
                href={COMPANY_INFO.socials.whatsapp}
                target="_blank"
                rel="noreferrer"
                className="bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 px-3 py-1.5 rounded-xl flex items-center gap-1.5 text-[11px] font-bold"
              >
                <MessageCircle className="w-3.5 h-3.5 text-emerald-400" />
                <span>WhatsApp</span>
              </a>
            </div>

            <button
              onClick={() => {
                onClose();
                onOpenBooking('elderly-care');
              }}
              className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-3.5 py-1.5 rounded-xl text-[11px] flex items-center gap-1.5 shadow-md"
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>Book Appointment</span>
            </button>
          </div>

        </div>

      </div>
    </div>
  );
};
