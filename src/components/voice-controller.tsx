'use client';

import { useEffect, useState, useRef } from 'react';
import * as Tone from 'tone';
import { Button } from '@/components/ui/button';
import { Volume2, VolumeX, Mic } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { generatePersonalizedVoicePrompt } from '@/ai/flows/personalized-voice-prompt';

export default function VoiceController() {
  const [isMuted, setIsMuted] = useState(true);
  const [isInitialized, setIsInitialized] = useState(false);
  const playerRef = useRef<Tone.Player | null>(null);
  const { toast } = useToast();

  const initializeAudio = async () => {
    if (isInitialized) return;

    try {
      await Tone.start();
      
      playerRef.current = new Tone.Player({
          url: "https://cdn.pixabay.com/audio/2022/10/20/audio_1696201f35.mp3",
          loop: true,
          autostart: true,
          fadeOut: 1,
          fadeIn: 1
      }).toDestination();
      
      await Tone.loaded();

      setIsInitialized(true);
      if (playerRef.current) {
        playerRef.current.volume.value = Tone.Destination.mute ? -Infinity : 0;
      }
      console.log("Audio context started and sound loaded.");

    } catch (error) {
        console.error("Failed to start audio:", error);
        toast({
            title: "Audio Error",
            description: "Could not initialize audio. Please interact with the page and try again.",
            variant: "destructive"
        })
    }
  };

  const handleVoiceCommand = async () => {
    try {
      const promptData = await generatePersonalizedVoicePrompt({ userActivity: 'Clicked voice button', userProgress: 50 });
      const utterance = new SpeechSynthesisUtterance(promptData.voicePrompt);
      speechSynthesis.speak(utterance);
    } catch (error) {
       console.error("Failed to get voice prompt:", error);
       toast({
            title: "Voice Error",
            description: "Could not generate voice prompt.",
            variant: "destructive"
        })
    }
  };
  
  useEffect(() => {
    if (!isInitialized || !playerRef.current) return;
    
    Tone.getDestination().mute = isMuted;

  }, [isMuted, isInitialized]);

  // Initial interaction listener
  useEffect(() => {
    const handleFirstInteraction = () => {
      if (!isInitialized) {
        initializeAudio();
      }
      window.removeEventListener('click', handleFirstInteraction);
      window.removeEventListener('keydown', handleFirstInteraction);
    };

    window.addEventListener('click', handleFirstInteraction);
    window.addEventListener('keydown', handleFirstInteraction);
    
    return () => {
        window.removeEventListener('click', handleFirstInteraction);
        window.removeEventListener('keydown', handleFirstInteraction);
        playerRef.current?.dispose();
    };
  }, [isInitialized]);

  return (
    <div className="fixed bottom-4 right-4 z-50 flex gap-2">
       <div className="relative group">
          <div className="absolute -top-14 right-1/2 translate-x-1/2 w-max bg-card border shadow-lg rounded-full px-4 py-2 text-sm font-semibold text-foreground opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
            Say 'Hello' to begin!
            <div className="absolute top-full right-1/2 translate-x-1/2 w-0 h-0 border-t-8 border-t-card border-l-8 border-l-transparent border-r-8 border-r-transparent"></div>
          </div>
          <Button
            onClick={handleVoiceCommand}
            variant="outline"
            size="icon"
            className="rounded-full bg-background/50 backdrop-blur-sm w-12 h-12"
          >
            <Mic className="h-6 w-6 text-primary" />
            <span className="sr-only">Toggle Voice Commands</span>
          </Button>
       </div>
      <Button
        variant="outline"
        size="icon"
        onClick={() => {
            if (!isInitialized) {
                initializeAudio();
            } else {
                setIsMuted(prev => !prev);
            }
        }}
        className="rounded-full bg-background/50 backdrop-blur-sm w-12 h-12"
      >
        {isMuted ? <VolumeX className="h-6 w-6" /> : <Volume2 className="h-6 w-6" />}
        <span className="sr-only">Toggle Sound</span>
      </Button>
    </div>
  );
}
