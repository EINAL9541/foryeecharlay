import { useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import { FloatingDoodles } from './components/common/FloatingDoodles';
import { MusicPlayer } from './components/common/MusicPlayer';
import { ScrapbookTabs, type TabId } from './components/common/ScrapbookTabs';
import { WelcomeCover } from './components/common/WelcomeCover';
import { GiftSelectorSection } from './components/gift/GiftSelectorSection';
import { LoveLetterSection } from './components/letter/LoveLetterSection';
import { MemoryLaneSection } from './components/memories/MemoryLaneSection';
import { HeroStorySection } from './components/story/HeroStorySection';
import { anniversaryConfig } from './data/anniversaryConfig';
import { useBackgroundMusic } from './hooks/useBackgroundMusic';

const VALID_TABS: TabId[] = ['story', 'memories', 'letter', 'gift'];

function readTabFromHash(): TabId {
  if (typeof window === 'undefined') return 'story';
  const raw = window.location.hash.replace('#', '') as TabId;
  return VALID_TABS.includes(raw) ? raw : 'story';
}

export function App() {
  const { couple, music } = anniversaryConfig;
  const [activeTab, setActiveTab] = useState<TabId>(readTabFromHash);
  const [coverOpen, setCoverOpen] = useState<boolean>(music.showWelcomeCover);

  const { isPlaying, startPlayback, pausePlayback, togglePlayback } = useBackgroundMusic({
    audioSrc: music.audioSrc,
    autoPlay: music.autoPlay,
  });

  useEffect(() => {
    const onHashChange = () => {
      setActiveTab(readTabFromHash());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleSelectTab = (tab: TabId) => {
    setActiveTab(tab);
    if (typeof window !== 'undefined') {
      window.history.replaceState(null, '', `#${tab}`);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleEnterWithMusic = () => {
    startPlayback();
    setCoverOpen(false);
  };

  const handleEnterSilently = () => {
    pausePlayback();
    setCoverOpen(false);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-dvh">
        <FloatingDoodles />

        <AnimatePresence>
          {coverOpen && (
            <WelcomeCover
              yourName={couple.yourName}
              girlfriendName={couple.girlfriendName}
              anniversaryLabel={couple.anniversaryLabel}
              buttonText={music.coverButtonText}
              onEnterWithMusic={handleEnterWithMusic}
              onEnterSilently={handleEnterSilently}
            />
          )}
        </AnimatePresence>

        <div className="relative z-10 mx-auto max-w-4xl px-2.5 pt-2 pb-[calc(6rem+env(safe-area-inset-bottom))] sm:px-6 sm:pt-6">
          <ScrapbookTabs activeTab={activeTab} onSelectTab={handleSelectTab} />

          {/* Main Scrapbook Notebook Page */}
          <main className="relative rounded-3xl border border-paper-border bg-paper/95 px-4 py-7 sm:px-9 sm:py-10 paper-shadow">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.24, ease: 'easeOut' }}
              >
                {activeTab === 'story' && (
                  <HeroStorySection onNextSection={() => handleSelectTab('memories')} />
                )}
                {activeTab === 'memories' && (
                  <MemoryLaneSection onNextSection={() => handleSelectTab('letter')} />
                )}
                {activeTab === 'letter' && (
                  <LoveLetterSection onNextSection={() => handleSelectTab('gift')} />
                )}
                {activeTab === 'gift' && <GiftSelectorSection />}
              </motion.div>
            </AnimatePresence>
          </main>

          <footer className="mt-6 flex items-center justify-center gap-1.5 text-center text-xs font-medium text-espresso-muted">
            <span>Made with love for {couple.girlfriendName} &bull; {couple.anniversaryLabel}</span>
            <Heart className="h-3.5 w-3.5 fill-terracotta text-terracotta-dark" aria-hidden="true" />
          </footer>
        </div>

        <MusicPlayer
          songTitle={music.songTitle}
          isPlaying={isPlaying}
          onToggle={togglePlayback}
        />
      </div>
    </MotionConfig>
  );
}

export default App;
