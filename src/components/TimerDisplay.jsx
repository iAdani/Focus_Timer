import React from 'react';

export default function TimerDisplay({ timeRemaining, initialTime }) {
  const minutes = Math.floor(timeRemaining / 60);
  const seconds = timeRemaining % 60;
  const formattedMinutes = minutes.toString().padStart(2, '0');
  const formattedSeconds = seconds.toString().padStart(2, '0');

  // calculate progress percentage
  const progressPercent = initialTime > 0 
    ? ((initialTime - timeRemaining) / initialTime) * 100 
    : 0;

  return (
    <>
      <div className="time-display">
        {formattedMinutes}:{formattedSeconds}
      </div>
      <div className="progress-container">
        <div 
          className="progress-bar" 
          style={{ width: `${progressPercent}%` }}
        ></div>
      </div>
    </>
  );
}
