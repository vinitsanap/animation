import { useCallback, useEffect, useRef, useState } from 'react';
import { ASSETS } from '../data/assets';

/**
 * Manages persistent background music using HTMLAudioElement.
 * Respects browser autoplay rules: playback begins only after user interaction.
 */
export function useMusic() {
  const audioRef = useRef(null);
  const userPausedRef = useRef(false);
  const pausedByVideoRef = useRef(false);
  const noticeTimerRef = useRef(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const [audioUnavailable, setAudioUnavailable] = useState(false);
  const [notice, setNotice] = useState('');

  const showNotice = useCallback((message) => {
    setNotice(message);
    if (noticeTimerRef.current) {
      window.clearTimeout(noticeTimerRef.current);
    }
    noticeTimerRef.current = window.setTimeout(() => {
      setNotice('');
    }, 4200);
  }, []);

  useEffect(() => {
    const audio = new Audio();
    audio.src = ASSETS.music.src;
    audio.loop = true;
    audio.preload = 'none';
    audio.volume = 0.55;

    const handleEnded = () => setIsPlaying(false);
    const handlePause = () => setIsPlaying(false);
    const handlePlay = () => {
      setIsPlaying(true);
      setAudioUnavailable(false);
    };
    const handleError = () => {
      setIsPlaying(false);
      setAudioUnavailable(true);
    };

    audio.addEventListener('ended', handleEnded);
    audio.addEventListener('pause', handlePause);
    audio.addEventListener('play', handlePlay);
    audio.addEventListener('error', handleError);

    audioRef.current = audio;

    return () => {
      if (noticeTimerRef.current) {
        window.clearTimeout(noticeTimerRef.current);
      }
      audio.pause();
      audio.removeEventListener('ended', handleEnded);
      audio.removeEventListener('pause', handlePause);
      audio.removeEventListener('play', handlePlay);
      audio.removeEventListener('error', handleError);
      audioRef.current = null;
    };
  }, []);

  const startMusic = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio || userPausedRef.current) return;
    if (!audio.paused) return;

    setHasStarted(true);
    try {
      await audio.play();
      setIsPlaying(true);
      setAudioUnavailable(false);
    } catch {
      setIsPlaying(false);
    }
  }, []);

  const toggleMusic = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio) return;

    pausedByVideoRef.current = false;

    if (!audio.paused) {
      userPausedRef.current = true;
      audio.pause();
      setIsPlaying(false);
      return;
    }

    userPausedRef.current = false;
    setHasStarted(true);
    try {
      await audio.play();
      setIsPlaying(true);
      setAudioUnavailable(false);
    } catch {
      setIsPlaying(false);
      setAudioUnavailable(true);
      showNotice(`Place ${ASSETS.music.title} at public${ASSETS.music.src} to enable music.`);
    }
  }, [showNotice]);

  const pauseForVideo = useCallback(() => {
    const audio = audioRef.current;
    if (!audio || audio.paused) return;
    pausedByVideoRef.current = true;
    audio.pause();
    setIsPlaying(false);
  }, []);

  const resumeAfterVideo = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio || !pausedByVideoRef.current || userPausedRef.current) return;
    pausedByVideoRef.current = false;
    try {
      await audio.play();
      setIsPlaying(true);
    } catch {
      setIsPlaying(false);
    }
  }, []);

  const resetMusic = useCallback(() => {
    const audio = audioRef.current;
    userPausedRef.current = false;
    pausedByVideoRef.current = false;
    setHasStarted(false);
    setNotice('');
    if (!audio) return;
    audio.pause();
    try {
      audio.currentTime = 0;
    } catch {
      // Ignore seek errors when no media source is loaded yet
    }
    setIsPlaying(false);
  }, []);

  return {
    isPlaying,
    hasStarted,
    audioUnavailable,
    notice,
    startMusic,
    toggleMusic,
    pauseForVideo,
    resumeAfterVideo,
    resetMusic,
  };
}
