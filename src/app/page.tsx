"use client";

import { useState } from 'react';
import Header from '@/components/header';
import Footer from '@/components/footer';
import VoiceController from '@/components/voice-controller';
import WelcomeModal from '@/components/welcome-modal';
import InteractiveHero from '@/components/home/interactive-hero';
import PersonalizationModal from '@/components/personalization-modal';

export default function Home() {
  const [isPersonalizationModalOpen, setIsPersonalizationModalOpen] = useState(false);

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
      <WelcomeModal />
      <PersonalizationModal 
        open={isPersonalizationModalOpen}
        onOpenChange={setIsPersonalizationModalOpen}
      />
    </>
  );
}
