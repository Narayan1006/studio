"use client";

import { useState, useEffect } from 'react';
import Header from '@/components/header';
import Footer from '@/components/footer';
import VoiceController from '@/components/voice-controller';
import WelcomeModal from '@/components/welcome-modal';
import InteractiveHero from '@/components/home/interactive-hero';
import PersonalizationModal from '@/components/personalization-modal';

export default function Home() {
  const [isPersonalizationModalOpen, setIsPersonalizationModalOpen] = useState(false);
  const [showWelcome, setShowWelcome] = useState(false);

  useEffect(() => {
    // Show personalization on first visit, welcome on subsequent visits.
    const hasVisited = localStorage.getItem('ecoAspireVisited');
    if (hasVisited) {
      const timer = setTimeout(() => {
        setShowWelcome(true);
      }, 1500);
      return () => clearTimeout(timer);
    } else {
        const timer = setTimeout(() => {
            setIsPersonalizationModalOpen(true);
        }, 1500);
        localStorage.setItem('ecoAspireVisited', 'true');
        return () => clearTimeout(timer);
    }
  }, []);

  return (
    <>
      <div className="relative flex min-h-screen flex-col">
        <Header />
        <main className="flex-1">
          <InteractiveHero onContinue={() => setIsPersonalizationModalOpen(true)} />
        </main>
        <Footer />
      </div>
      <VoiceController />
      <WelcomeModal open={showWelcome} onOpenChange={setShowWelcome} />
      <PersonalizationModal 
        open={isPersonalizationModalOpen}
        onOpenChange={setIsPersonalizationModalOpen}
      />
    </>
  );
}
