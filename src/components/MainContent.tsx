'use client';

import { useState, useEffect } from 'react';
import CinemaIntro from './CinemaIntro';
import NavBar from './NavBar';
import HeroSection from './HeroSection';
import SeasonTimeline from './SeasonTimeline';
import PhotoGallery from './PhotoGallery';
import Countdown from './Countdown';
import LoveMessage from './LoveMessage';
import WeddingDetails from './WeddingDetails';
import SlotMachineGame from './SlotMachineGame';
import Guestbook from './Guestbook';
import Footer from './Footer';
import BackgroundMusic from './BackgroundMusic';

interface MainContentProps {
  guestName?: string;
}

export default function MainContent({ guestName }: MainContentProps) {
  const [introComplete, setIntroComplete] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    // Check if intro was already seen in this session
    const seen = sessionStorage.getItem('cinema-intro-seen');
    if (seen) setIntroComplete(true);
  }, []);

  const handleIntroComplete = () => {
    setIntroComplete(true);
    sessionStorage.setItem('cinema-intro-seen', '1');
  };

  if (!mounted) return null;

  return (
    <>
      {/* Background Music — autoPlay triggers after intro user gesture */}
      <BackgroundMusic autoPlay={introComplete} />

      {/* Cinema Intro / Onboarding */}
      {!introComplete && (
        <CinemaIntro onComplete={handleIntroComplete} />
      )}

      {/* Main site */}
      {introComplete && (
        <main>
          <NavBar />
          <HeroSection guestName={guestName} />
          <SeasonTimeline />
          <Countdown />
          <PhotoGallery />
          <LoveMessage />
          <WeddingDetails />
          <SlotMachineGame />
          <Guestbook />
          <Footer />
        </main>
      )}
    </>
  );
}
