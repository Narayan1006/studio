import Header from '@/components/header';
import Hero from '@/components/hero';
import Features from '@/components/features';
import ScrollStory from '@/components/scroll-story';
import CtaSection from '@/components/cta-section';
import Footer from '@/components/footer';
import VoiceController from '@/components/voice-controller';
import WelcomeModal from '@/components/welcome-modal';

export default function Home() {
  return (
    <>
      <div className="relative flex min-h-screen flex-col">
        <Header />
        <main className="flex-1">
          <Hero />
          <Features />
          <ScrollStory />
          <CtaSection />
        </main>
        <Footer />
      </div>
      <VoiceController />
      <WelcomeModal />
    </>
  );
}
