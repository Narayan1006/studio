"use client";

import Header from '@/components/header';
import Footer from '@/components/footer';
import VoiceController from '@/components/voice-controller';
import InteractiveHero from '@/components/home/interactive-hero';
import About from '@/components/home/about';
import Services from '@/components/home/services';
import Impact from '@/components/home/impact';
import Contact from '@/components/home/contact';
import { Button } from '@/components/ui/button';
import { ArrowUp } from 'lucide-react';
import { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';

const DemoModal = dynamic(() => import('@/components/demo-modal'), { ssr: false });

export default function Home() {
  const [showScroll, setShowScroll] = useState(false);
  const [demoModalOpen, setDemoModalOpen] = useState(false);

  const checkScrollTop = () => {
    if (!showScroll && window.pageYOffset > 400){
      setShowScroll(true);
    } else if (showScroll && window.pageYOffset <= 400){
      setShowScroll(false);
    }
  };

  const scrollTop = () =>{
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  useEffect(() => {
    window.addEventListener('scroll', checkScrollTop);
    return () => {
      window.removeEventListener('scroll', checkScrollTop);
    }
  }, [showScroll]);

  return (
    <>
      <div className="relative flex min-h-screen flex-col bg-background">
        <Header />
        <main className="flex-1">
          <InteractiveHero onTakeTour={() => setDemoModalOpen(true)} />
          <About />
          <Services />
          <Impact />
          <Contact />
        </main>
        <Footer />
      </div>
      <VoiceController />
       {showScroll && (
        <Button onClick={scrollTop} size="icon" className="fixed bottom-32 right-4 z-50 rounded-full shadow-lg">
          <ArrowUp className="h-6 w-6" />
        </Button>
      )}
      <DemoModal open={demoModalOpen} onOpenChange={setDemoModalOpen} />
    </>
  );
}
