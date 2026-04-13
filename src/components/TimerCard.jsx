import React, { useState, useEffect, useRef } from 'react';
import TimerDisplay from './TimerDisplay';
import TimerControls from './TimerControls';
import TimeSettings from './TimeSettings';
import { useAlarm } from '../hooks/useAlarm';

const DEFAULT_MINUTES = 25;
const DEFAULT_SECONDS = 0;

const getInitialGap = () => Math.floor(Math.random() * 120) + 60;

export default function TimerCard() {
  const [initialTime, setInitialTime] = useState(DEFAULT_MINUTES * 60 + DEFAULT_SECONDS);
  const [timeRemaining, setTimeRemaining] = useState(initialTime);
  const [status, setStatus] = useState('idle');
  const [showSettings, setShowSettings] = useState(false);
  const [sessionLabel, setSessionLabel] = useState('FOCUS SESSION');
  
  // New options
  const [isMuted, setIsMuted] = useState(false);
  const [chimeInterval, setChimeInterval] = useState(0); // in seconds
  
  const timerRef = useRef(null);
  const playAlarm = useAlarm();
  const nextChangeRef = useRef(initialTime - getInitialGap());

  // Handle empowering sentences logic
  useEffect(() => {
    if (status === 'idle') {
      setSessionLabel('FOCUS SESSION');
      nextChangeRef.current = initialTime - getInitialGap();
    } else if (status === 'finished') {
      const finishMessages = ["Well Done!", "YOU DID IT!", "Incredible Focus!", "Session Complete!", "Great Work!"];
      setSessionLabel(finishMessages[Math.floor(Math.random() * finishMessages.length)]);
    }
  }, [status, initialTime]);

  useEffect(() => {
    if (status === 'running' && initialTime > 300) {
      if (timeRemaining <= nextChangeRef.current && timeRemaining > 0) {
        const sentences = [
          "Focus Session", "Keep Going!", "You Got This!", 
          "Your Focus is Outstanding!", "Stay Locked In",
          "Deep Work Mode", "Almost There", "One Step at a Time", "Unstoppable"
        ];
        
        setSessionLabel(prev => {
          let random;
          do { random = sentences[Math.floor(Math.random() * sentences.length)]; } while (random === prev);
          return random;
        });
        
        const nextGap = Math.floor(Math.random() * 120) + 60;
        nextChangeRef.current = timeRemaining - nextGap;
      }
    }
  }, [timeRemaining, status, initialTime]);

  // Handle countdown
  useEffect(() => {
    if (status === 'running') {
      timerRef.current = setInterval(() => {
        setTimeRemaining((prev) => {
          const next = prev - 1;
          
          if (next <= 0) {
            clearInterval(timerRef.current);
            setStatus('finished');
            if (!isMuted) playAlarm();
            return 0;
          }

          // Trigger periodic chime (only if not muted, interval > 0, and not the exact end)
          if (!isMuted && chimeInterval > 0) {
            // We check against `initialTime - next` so the interval counts forward from 0
            // OR check if `initialTime % interval === next % interval` ?
            // Usually interval means "every X seconds" -> initialTime - next = elapsed
            const elapsed = initialTime - next;
            if (elapsed % chimeInterval === 0) {
              playAlarm();
            }
          }

          return next;
        });
      }, 1000);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [status, playAlarm, isMuted, chimeInterval, initialTime]);

  const handleStart = () => {
    if (timeRemaining > 0) setStatus('running');
  };

  const handlePause = () => setStatus('paused');

  const handleStop = () => {
    setStatus('idle');
    setTimeRemaining(initialTime);
  };

  const handleReset = () => {
    setStatus('idle');
    setTimeRemaining(initialTime);
  };

  const handleOpenSettings = () => {
    setShowSettings(true);
    setStatus('idle');
  };

  const handleSaveSettings = (min, sec, muted, interval) => {
    const totalSeconds = min * 60 + sec;
    setInitialTime(totalSeconds);
    setTimeRemaining(totalSeconds);
    setIsMuted(muted);
    setChimeInterval(interval);
    setStatus('idle');
    setShowSettings(false);
  };

  return (
    <div className="timer-card-wrapper">
      <div className="timer-card">
        <div className="session-label">{sessionLabel}</div>

        <TimerDisplay timeRemaining={timeRemaining} initialTime={initialTime} />
        
        <TimerControls 
          status={status}
          timeRemaining={timeRemaining}
          initialTime={initialTime}
          onStart={handleStart}
          onPause={handlePause}
          onStop={handleStop}
          onReset={handleReset}
          onOpenSettings={handleOpenSettings}
        />

        <TimeSettings 
          isVisible={showSettings}
          onClose={() => setShowSettings(false)}
          onSave={handleSaveSettings}
          currentMinutes={Math.floor(initialTime / 60)}
          currentSeconds={initialTime % 60}
          currentMuted={isMuted}
          currentChimeInterval={chimeInterval}
        />
      </div>
    </div>
  );
}
