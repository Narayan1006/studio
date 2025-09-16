'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Mic } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { generatePersonalizedVoicePrompt } from '@/ai/flows/personalized-voice-prompt';

export default function VoiceController() {
  const [isProcessing, setIsProcessing] = useState(false);
  const { toast } = useToast();

  const handleVoiceCommand = async () => {
    setIsProcessing(true);
    try {
      const promptData = await generatePersonalizedVoicePrompt({ userActivity: 'Clicked voice button', userProgress: 50 });
      const utterance = new SpeechSynthesisUtterance(promptData.voicePrompt);
      speechSynthesis.speak(utterance);
    } catch (error) {
       console.error("Failed to get voice prompt:", error);
       toast({
            title: "Voice Error",
            description: "Could not generate voice prompt. Please try again.",
            variant: "destructive"
        })
    } finally {
        setIsProcessing(false);
    }
  };
  
  return (
    <div className="fixed bottom-4 right-4 z-50 flex gap-2">
       <div className="relative group">
          <div className="absolute -top-14 right-1/2 translate-x-1/2 w-max bg-card border shadow-lg rounded-full px-4 py-2 text-sm font-semibold text-foreground opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
            Say 'Hello' to begin!
            <div className="absolute top-full right-1/2 translate-x-1/2 w-0 h-0 border-t-8 border-t-card border-l-8 border-l-transparent border-r-8 border-r-transparent"></div>
          </div>
          <Button
            onClick={handleVoiceCommand}
            disabled={isProcessing}
            variant="outline"
            size="icon"
            className="rounded-full bg-background/50 backdrop-blur-sm w-12 h-12"
          >
            <Mic className="h-6 w-6 text-primary" />
            <span className="sr-only">Use Voice Commands</span>
          </Button>
       </div>
    </div>
  );
}
