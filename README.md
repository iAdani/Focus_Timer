# 🚀 Focus Timer

A highly functional, state-aware Focus Timer built with React. It goes beyond a simple countdown by intelligently managing active states, offering rapid keyboard-driven input setups, and keeping you engaged with a dynamically expanding motivation engine.

## ✨ Key Technical Features

- **Lightning-Fast Keyboard Input:** No clunky dropdowns or browser spinners. Set your timer rapidly using four independent digit dials. Type numbers to auto-advance, utilize `Left/Right` keys to navigate the boxes, and `Up/Down` to cycle values (with smart boundary-caps built right in).
- **Intelligent State Engine:** Context-aware UI. The overarching state machine calculates valid actions instantaneously. Buttons like Start, Pause, or Settings gracefully gray-out and lock when they aren't logically valid for your current focus session state.
- **Dynamic Motivation System:** For any deep-work sessions set over 5 minutes, the timer engine silently begins shuffling through empowering quotes *(e.g., "Deep Work Mode", "Keep Going!")* at randomized minute intervals. Upon reaching `00:00`, it declares victory with a randomized success phrase.
- **Periodic Interval Chimes:** Need a nudge every X minutes within a long session? You can configure an automated digital chime to sound in intervals precisely down to 15-second caps. 
- **Standalone Audio Architecture:** The alarms and chimes are synthetically engineered using the browser's native **Web Audio API**. There are zero external `.mp3` payloads—the synthesizer plays a pleasant major arpeggio organically. It fully integrates with a top-level **Mute Toggle** if you need absolute silence.

## 🎨 Design Aesthetic

While functionally heavy, it stays out of your way visually:
- Built around a minimalist "void" dark-mode theme designed natively in vanilla CSS.
- The timer sits on a sleek, frosted-glass card (`backdrop-filter`) with a subtle ambient purple-indigo glowing border wrapper.
- Uses `Space Grotesk` tabular numerals to guarantee the massive layout never randomly jitters as seconds tick down.

## ⚙️ Getting Started

Running the application locally is incredibly slim:

1. **Clone & Install:**
   ```bash
   git clone https://github.com/iAdani/Focus-Timer.git
   cd Focus-Timer
   npm install
   ```

2. **Run Development Server:**
   ```bash
   npm run dev
   ```

3. **Operate:** Open your browser to `http://localhost:5173/`. Click `New`, use your arrow keys to setup an interval, and hit Start!
