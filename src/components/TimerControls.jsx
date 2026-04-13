import React from 'react';
import { Play, Pause, Square, Settings, RotateCcw } from 'lucide-react';

export default function TimerControls({ 
  status,
  timeRemaining,
  initialTime,
  onStart, 
  onPause, 
  onStop, 
  onOpenSettings,
  onReset
}) {
  
  // Logic for whether a button is active/enabled
  const canStart = (status === 'idle' || status === 'paused') && timeRemaining > 0;
  const canPause = status === 'running';
  const canStop = status === 'running' || status === 'paused';
  const canReset = status !== 'idle' || timeRemaining !== initialTime;
  const canNew = status === 'idle' || status === 'finished';

  // Any usable button will be primary (purple). Unusable ones are ghost and disabled.
  const getButtonClass = (isActive) => isActive ? 'btn-primary' : 'btn-ghost';

  return (
    <div className="controls-row">
      <button 
        className={getButtonClass(canNew)} 
        onClick={onOpenSettings}
        disabled={!canNew}
      >
        <Settings size={16} /> New
      </button>
      
      <button 
        className={getButtonClass(canReset)} 
        onClick={onReset}
        disabled={!canReset}
      >
        <RotateCcw size={16} /> Reset
      </button>
      
      {canPause ? (
         <button className={getButtonClass(canPause)} onClick={onPause}>
           <Pause size={16} color="currentColor" /> Pause
         </button>
      ) : (
         <button className={getButtonClass(canStart)} onClick={onStart} disabled={!canStart}>
           <Play size={16} color="currentColor" /> Start
         </button>
      )}

      <button className={getButtonClass(canStop)} onClick={onStop} disabled={!canStop}>
        <Square size={16} fill="currentColor" /> Stop
      </button>
    </div>
  );
}
