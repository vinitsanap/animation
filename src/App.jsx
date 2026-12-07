import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { FloatingParticles } from './components/FloatingParticles';
import { Navigation } from './components/Navigation';
import { PageTransition } from './components/PageTransition';
import { TOTAL_PAGES } from './data/birthdayContent';
import { useMusic } from './hooks/useMusic';
import { Balloons } from './pages/Balloons';
import { BirthdayCake } from './pages/BirthdayCake';
import { FinalSurprise } from './pages/FinalSurprise';
import { Gift } from './pages/Gift';
import { LoveLetter } from './pages/LoveLetter';
import { Reasons } from './pages/Reasons';
import { Welcome } from './pages/Welcome';

const INITIAL_CANDLES = [false, false, false];

/**
 * Central orchestrator for Khushi's 7-page birthday surprise experience.
 * Holds shared progress state so Back navigation preserves progress and Replay resets everything.
 */
export function App() {
  const [currentPage, setCurrentPage] = useState(1);
  const [experienceVersion, setExperienceVersion] = useState(0);

  const [poppedBalloons, setPoppedBalloons] = useState([]);
  const [extinguishedCandles, setExtinguishedCandles] = useState(INITIAL_CANDLES);
  const [openedReasons, setOpenedReasons] = useState([]);
  const [letterCompleted, setLetterCompleted] = useState(false);

  const music = useMusic();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentPage]);

  const goToPage = useCallback((pageNumber) => {
    setCurrentPage(Math.min(TOTAL_PAGES, Math.max(1, pageNumber)));
  }, []);

  const handleStart = useCallback(() => {
    music.startMusic();
    goToPage(2);
  }, [music, goToPage]);

  const handleBack = useCallback(() => {
    goToPage(currentPage - 1);
  }, [currentPage, goToPage]);

  const handlePopBalloon = useCallback((id) => {
    setPoppedBalloons((prev) => (prev.includes(id) ? prev : [...prev, id]));
  }, []);

  const handleExtinguishCandle = useCallback((candleIndex) => {
    setExtinguishedCandles((prev) =>
      prev.map((isOut, idx) => (idx === candleIndex ? true : isOut))
    );
  }, []);

  const handleOpenReason = useCallback((id) => {
    setOpenedReasons((prev) => (prev.includes(id) ? prev : [...prev, id]));
  }, []);

  const handleCompleteLetter = useCallback(() => {
    setLetterCompleted(true);
  }, []);

  const handleReplay = useCallback(() => {
    music.resetMusic();
    setPoppedBalloons([]);
    setExtinguishedCandles(INITIAL_CANDLES);
    setOpenedReasons([]);
    setLetterCompleted(false);
    setExperienceVersion((prev) => prev + 1);
    setCurrentPage(1);
  }, [music]);

  const renderPage = () => {
    switch (currentPage) {
      case 1:
        return <Welcome key={`welcome-${experienceVersion}`} onStart={handleStart} />;
      case 2:
        return (
          <Balloons
            key={`balloons-${experienceVersion}`}
            poppedIds={poppedBalloons}
            onPopBalloon={handlePopBalloon}
            onContinue={() => goToPage(3)}
          />
        );
      case 3:
        return (
          <BirthdayCake
            key={`cake-${experienceVersion}`}
            extinguishedCandles={extinguishedCandles}
            onExtinguishCandle={handleExtinguishCandle}
            onContinue={() => goToPage(4)}
          />
        );
      case 4:
        return (
          <Reasons
            key={`reasons-${experienceVersion}`}
            openedReasons={openedReasons}
            onOpenReason={handleOpenReason}
            onContinue={() => goToPage(5)}
          />
        );
      case 5:
        return (
          <LoveLetter
            key={`letter-${experienceVersion}`}
            isCompleted={letterCompleted}
            onCompleteLetter={handleCompleteLetter}
            onContinue={() => goToPage(6)}
          />
        );
      case 6:
        return (
          <Gift
            key={`gift-${experienceVersion}`}
            onOpenGift={() => goToPage(7)}
          />
        );
      case 7:
        return (
          <FinalSurprise
            key={`final-${experienceVersion}`}
            onReplay={handleReplay}
            onVideoPlay={music.pauseForVideo}
            onVideoStop={music.resumeAfterVideo}
          />
        );
      default:
        return <Welcome key={`welcome-${experienceVersion}`} onStart={handleStart} />;
    }
  };

  return (
    <div className="app-shell">
      <FloatingParticles />

      <Navigation
        currentPage={currentPage}
        onBack={handleBack}
        isMusicPlaying={music.isPlaying}
        onToggleMusic={music.toggleMusic}
        musicNotice={music.notice}
      />

      <main className="app-main">
        <AnimatePresence mode="wait">
          <PageTransition pageKey={`${currentPage}-${experienceVersion}`}>
            {renderPage()}
          </PageTransition>
        </AnimatePresence>
      </main>
    </div>
  );
}

export default App;
