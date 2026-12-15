import { useCallback, useEffect, useRef, useState } from 'react';
import { AmbientMusicBox } from '../utils/ambientMusicBox';

interface UseBackgroundMusicOptions {
  audioSrc: string;
  autoPlay: boolean;
}

/**
 * Shared background audio controller with synchronous tap-gesture playback
 * (for iOS Safari / Android Chrome autoplay policies) and a graceful music-box
 * fallback only when the configured audio file is missing or unsupported.
 */
export function useBackgroundMusic({ audioSrc, autoPlay }: UseBackgroundMusicOptions) {
  const [isPlaying, setIsPlaying] = useState(false);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const musicBoxRef = useRef<AmbientMusicBox | null>(null);
  const audioMissingRef = useRef(false);
  const userPausedRef = useRef(false);
  const isPlayingRef = useRef(false);

  const setPlayingState = useCallback((next: boolean) => {
    isPlayingRef.current = next;
    setIsPlaying(next);
  }, []);

  const startMusicBox = useCallback(() => {
    if (!musicBoxRef.current) {
      musicBoxRef.current = new AmbientMusicBox();
    }
    musicBoxRef.current.start();
    setPlayingState(true);
  }, [setPlayingState]);

  /**
   * Starts playback synchronously inside the current call stack so mobile
   * browsers honor user tap gestures.
   */
  const startPlayback = useCallback((): void => {
    userPausedRef.current = false;

    if (audioMissingRef.current || !audioRef.current) {
      startMusicBox();
      return;
    }

    const audio = audioRef.current;
    try {
      const playResult = audio.play();
      if (playResult && typeof playResult.then === 'function') {
        playResult
          .then(() => {
            setPlayingState(true);
          })
          .catch((err: unknown) => {
            const errorName = err instanceof DOMException ? err.name : '';
            if (errorName === 'NotAllowedError') {
              // Browser blocked unmuted autoplay without gesture; wait for tap
              setPlayingState(false);
              return;
            }
            if (errorName === 'NotSupportedError' || audio.error) {
              audioMissingRef.current = true;
              startMusicBox();
            } else {
              setPlayingState(false);
            }
          });
      } else {
        setPlayingState(true);
      }
    } catch {
      audioMissingRef.current = true;
      startMusicBox();
    }
  }, [setPlayingState, startMusicBox]);

  const pausePlayback = useCallback(() => {
    userPausedRef.current = true;
    audioRef.current?.pause();
    musicBoxRef.current?.stop();
    setPlayingState(false);
  }, [setPlayingState]);

  const togglePlayback = useCallback(() => {
    if (isPlayingRef.current) {
      pausePlayback();
    } else {
      startPlayback();
    }
  }, [pausePlayback, startPlayback]);

  useEffect(() => {
    audioMissingRef.current = false;
    const audio = new Audio(audioSrc);
    audio.loop = true;
    audio.volume = 0.45;
    audio.preload = 'auto';
    audio.setAttribute('playsinline', '');

    const handleError = () => {
      audioMissingRef.current = true;
      if (isPlayingRef.current) {
        startMusicBox();
      }
    };

    audio.addEventListener('error', handleError);
    audioRef.current = audio;

    if (autoPlay && !userPausedRef.current) {
      startPlayback();
    }

    return () => {
      audio.removeEventListener('error', handleError);
      audio.pause();
      audioRef.current = null;
      musicBoxRef.current?.dispose();
      musicBoxRef.current = null;
      isPlayingRef.current = false;
    };
  }, [audioSrc, autoPlay, startMusicBox, startPlayback]);

  // Unlock audio on the first tap/keypress anywhere if autoplay was blocked
  useEffect(() => {
    if (!autoPlay) return;

    const handleFirstInteraction = () => {
      if (userPausedRef.current || isPlayingRef.current) return;
      startPlayback();
    };

    window.addEventListener('pointerdown', handleFirstInteraction, { passive: true });
    window.addEventListener('keydown', handleFirstInteraction, { passive: true });

    return () => {
      window.removeEventListener('pointerdown', handleFirstInteraction);
      window.removeEventListener('keydown', handleFirstInteraction);
    };
  }, [autoPlay, startPlayback]);

  return {
    isPlaying,
    startPlayback,
    pausePlayback,
    togglePlayback,
  };
}
