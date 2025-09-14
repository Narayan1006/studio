import Header from '@/components/header';
import Footer from '@/components/footer';
import VoiceController from '@/components/voice-controller';
import WelcomeModal from '@/components/welcome-modal';
import InteractiveHero from '@/components/home/interactive-hero';

export default function Home() {
  return (
    <>
      <div className="relative flex min-h-screen flex-col">
        <Header />
        <main className="flex-1">
          <InteractiveHero />
        </main>
        <Footer />
      </div>
      <VoiceController />
      <WelcomeModal />
    </>
  );
}
