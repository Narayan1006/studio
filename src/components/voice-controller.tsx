'use client';

import { useEffect, useState, useRef } from 'react';
import * as Tone from 'tone';
import { generatePersonalizedVoicePrompt } from '@/ai/flows/personalized-voice-prompt';
import { Button } from '@/components/ui/button';
import { Volume2, VolumeX } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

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
            url: "https://freesound.org/data/previews/413/413329_5121236-hq.mp3", // Ambient forest sound
            loop: true,
            autostart: false,
            fadeOut: 1,
            fadeIn: 1
        }).toDestination();
        
        await Tone.loaded();

        setIsInitialized(true);
        console.log("Audio context started and sound loaded.");
        
        // Fetch and speak prompt
        const promptData = await generatePersonalizedVoicePrompt({ userActivity: 'Landed on homepage', userProgress: 0 });
        const utterance = new SpeechSynthesisUtterance(promptData.voicePrompt);
        speechSynthesis.speak(utterance);
        
        // Start playing sound unmuted
        setIsMuted(false);

    } catch (error) {
        console.error("Failed to start audio:", error);
        toast({
            title: "Audio Error",
            description: "Could not initialize audio. Please interact with the page and try again.",
            variant: "destructive"
        })
    }
  };

  useEffect(() => {
    if (!isInitialized || !playerRef.current) return;
    
    if (!isMuted) {
      if (playerRef.current.state !== 'started') {
        playerRef.current.start();
      }
      Tone.getDestination().mute = false;
    } else {
      Tone.getDestination().mute = true;
    }
  }, [isMuted, isInitialized]);

  // Initial interaction listener
  useEffect(() => {
    const handleFirstInteraction = () => {
        initializeAudio();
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
  }, []);

  return (
    <div className="fixed bottom-4 right-4 z-50">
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
        className="rounded-full bg-background/50 backdrop-blur-sm"
      >
        {isMuted ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
        <span className="sr-only">Toggle Sound</span>
      </Button>
    </div>
  );
}
