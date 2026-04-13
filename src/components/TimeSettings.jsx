import React, { useState, useEffect, useRef } from 'react';

export default function TimeSettings({ 
  isVisible, 
  onClose, 
  onSave, 
  currentMinutes, 
  currentSeconds,
  currentMuted,
  currentChimeInterval // in seconds
}) {
  const [m1, setM1] = useState('0');
  const [m2, setM2] = useState('0');
  const [s1, setS1] = useState('0');
  const [s2, setS2] = useState('0');

  const [isMuted, setIsMuted] = useState(false);
  const [chimeMins, setChimeMins] = useState('0');
  const [chimeSecs, setChimeSecs] = useState('0'); // 0, 15, 30, 45

  const refs = [useRef(null), useRef(null), useRef(null), useRef(null)];
  const setters = [setM1, setM2, setS1, setS2];
  const values = [m1, m2, s1, s2];
  const limits = [9, 9, 5, 9];

  useEffect(() => {
    if (isVisible) {
      const ms = currentMinutes.toString().padStart(2, '0');
      const ss = currentSeconds.toString().padStart(2, '0');
      setM1(ms.length > 2 ? ms[ms.length - 2] : ms[0] || '0');
      setM2(ms.length > 2 ? ms[ms.length - 1] : ms[1] || ms[0] || '0');
      setS1(ss[0] || '0');
      setS2(ss[1] || ss[0] || '0');

      setIsMuted(currentMuted || false);
      const cMins = Math.floor((currentChimeInterval || 0) / 60);
      const cSecs = (currentChimeInterval || 0) % 60;
      setChimeMins(cMins.toString());
      setChimeSecs(cSecs.toString());
    }
  }, [isVisible, currentMinutes, currentSeconds, currentMuted, currentChimeInterval]);

  const handleFocus = (e) => e.target.select();

  const handleKeyDown = (e, index) => {
    if (e.key === 'ArrowRight') {
      if (index < 3) refs[index + 1].current.focus();
      e.preventDefault();
    } else if (e.key === 'ArrowLeft') {
      if (index > 0) refs[index - 1].current.focus();
      e.preventDefault();
    } else if (e.key === 'ArrowUp') {
      const val = parseInt(values[index], 10);
      setters[index]( ((val + 1) % (limits[index] + 1)).toString() );
      e.preventDefault();
    } else if (e.key === 'ArrowDown') {
      const val = parseInt(values[index], 10);
      setters[index]( val === 0 ? limits[index].toString() : (val - 1).toString() );
      e.preventDefault();
    } else if (/^\d$/.test(e.key)) {
      let parsed = parseInt(e.key, 10);
      if (parsed > limits[index]) parsed = limits[index];
      setters[index](parsed.toString());
      if (index < 3) refs[index + 1].current.focus();
      e.preventDefault();
    } else if (e.key === 'Backspace' || e.key === 'Delete') {
      setters[index]('0');
      if (e.key === 'Backspace' && index > 0) refs[index - 1].current.focus();
      e.preventDefault();
    }
  };

  const handleSave = () => {
    const min = parseInt(m1 + m2, 10);
    const sec = parseInt(s1 + s2, 10);
    
    let cm = parseInt(chimeMins, 10);
    if (isNaN(cm) || cm < 0) cm = 0;
    let cs = parseInt(chimeSecs, 10);
    if (![0, 15, 30, 45].includes(cs)) cs = 0;
    
    const intervalSecs = cm * 60 + cs;

    onSave(min, sec, isMuted, isMuted ? 0 : intervalSecs);
  };

  return (
    <div className={`settings-overlay ${isVisible ? 'visible' : ''}`}>
      <h3>Set Focus Time</h3>
      
      <div className="settings-inputs">
        <div className="digit-group">
          <input type="text" inputMode="numeric" className="settings-digit" value={m1} ref={refs[0]} onChange={() => {}} onKeyDown={(e) => handleKeyDown(e, 0)} onFocus={handleFocus} />
          <input type="text" inputMode="numeric" className="settings-digit" value={m2} ref={refs[1]} onChange={() => {}} onKeyDown={(e) => handleKeyDown(e, 1)} onFocus={handleFocus} />
        </div>
        <span>:</span>
        <div className="digit-group">
          <input type="text" inputMode="numeric" className="settings-digit" value={s1} ref={refs[2]} onChange={() => {}} onKeyDown={(e) => handleKeyDown(e, 2)} onFocus={handleFocus} />
          <input type="text" inputMode="numeric" className="settings-digit" value={s2} ref={refs[3]} onChange={() => {}} onKeyDown={(e) => handleKeyDown(e, 3)} onFocus={handleFocus} />
        </div>
      </div>

      <div className="settings-options">
        <div className="setting-row">
          <label>
            <input type="checkbox" className="setting-checkbox" checked={isMuted} onChange={(e) => setIsMuted(e.target.checked)} />
            Mute Alarm & Chimes
          </label>
        </div>

        <div className={`setting-row ${isMuted ? 'disabled-text' : ''}`}>
          <label>Periodic Chime</label>
          <div className="interval-inputs">
            <input 
              type="text"
              inputMode="numeric"
              className="interval-input" 
              value={chimeMins} 
              onChange={e => {
                let val = e.target.value.replace(/\D/g, '');
                if (val.length > 2) val = val.slice(0, 2); // Limit to 99 min
                setChimeMins(val);
              }} 
              onBlur={e => {
                if (e.target.value === '') setChimeMins('0');
              }}
              onKeyDown={e => {
                if (e.key === 'ArrowUp') {
                  e.preventDefault();
                  setChimeMins(prev => {
                    let val = parseInt(prev, 10) || 0;
                    return val < 99 ? (val + 1).toString() : '99';
                  });
                } else if (e.key === 'ArrowDown') {
                  e.preventDefault();
                  setChimeMins(prev => {
                    let val = parseInt(prev, 10) || 0;
                    return val > 0 ? (val - 1).toString() : '0';
                  });
                }
              }}
              disabled={isMuted}
            /> min
            <select 
              className="interval-input" 
              value={chimeSecs} 
              onChange={e => setChimeSecs(e.target.value)}
              disabled={isMuted}
            >
              <option value="0">00 s</option>
              <option value="15">15 s</option>
              <option value="30">30 s</option>
              <option value="45">45 s</option>
            </select>
          </div>
        </div>
      </div>

      <div className="settings-actions">
        <button className="btn-ghost" onClick={onClose}>Cancel</button>
        <button className="btn-primary" onClick={handleSave}>Save</button>
      </div>
    </div>
  );
}
