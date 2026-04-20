# IntuRhythm

**Somatic entrainment & wellness application — guided breathing sessions driven by neuroscience-based frequency protocols.**

![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![React](https://img.shields.io/badge/React-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Canvas API](https://img.shields.io/badge/Canvas_API-FF6F00?style=for-the-badge)
![Web Audio API](https://img.shields.io/badge/Web_Audio_API-8B5CF6?style=for-the-badge)

---

## Overview

**IntuRhythm** is a web-based meditation application that guides users through somatic entrainment sessions — precisely timed visual and auditory rhythms calibrated to specific neurological frequencies. A central breathing orb, rendered on Canvas at 60fps, pulses at frequencies mapped to brainwave bands (theta, alpha, beta). The user's breathing entrains to this rhythm, while a simulated HRV coherence model provides real-time biofeedback.

The application features four progressive protocols, synthesized audio (no external files), progressive session unlocking, streak tracking, and deliberate silence phases ("The Node") that create moments of absolute visual stillness — a key design element rooted in zero-point meditation research.

**No backend. No accounts. No audio files.** Everything runs client-side, persisted to localStorage.

<p align="center">
  <img src="docs/inturhythm_overview.png" alt="IntuRhythm — Active session with breathing orb, coherence gauge, and frequency meter" width="600" />
</p>

---

## Biological Foundation

To get the most out of **IntuRhythm**, it helps to understand the physiological principles that drive the experience. This application is not a traditional meditation timer; it is a tool for **Somatic Entrainment**.

### What is Somatic Meditation?
"Somatic" simply means "of the body." While many meditation practices focus on the mind—visualizing images or repeating mantras—somatic practices focus on the body’s physical sensations and physiological rhythms. IntuRhythm uses the body as the gateway to the mind, using your breathing as a physical lever to shift your nervous system.

### Understanding Entrainment
Entrainment is a law of physics where two oscillating systems (like two pendulums or two heartbeats) tend to synchronize their rhythm over time. 
*   **Visual Entrainment:** The glowing orb pulses at specific frequencies. As you watch it, your breathing naturally begins to match that pulse.
*   **Neurological Entrainment:** As your breathing stabilizes, your brainwaves begin to mimic the frequency of the orb, moving you from high-stress "Beta" states into the calm of "Alpha" or the deep recovery of "Theta."

### The Vagus Nerve & Breathing Ratios
Your breathing is one of the few parts of your "autonomic" nervous system that you can control. By following the specific ratios in these protocols (like the extended exhales in the **Ground** protocol), you are physically stimulating the **Vagus Nerve**. This nerve acts as the "brake" for your stress response, manually signaling your heart and brain to enter a state of deep rest and repair.

### Binaural Beats & Synthesized Audio
When enabled, the app plays two slightly different tones in each ear. Your brain processes the difference between these tones as a rhythmic "pulse." This isn't just background noise; it is a mathematical signal designed to help your brainwaves synchronize with the session's target frequency. Because this audio is synthesized in real-time by your browser, it is perfectly aligned with the visual pulse of the orb.

---

## Protocols

Each protocol targets a specific physiological state through frequency selection and breathing ratio design.

| Protocol | Target State | Frequency Range | Breathing Ratio | Duration | Phases |
|----------|-------------|----------------|----------------|----------|--------|
| **Ground** | Parasympathetic activation | 7.83 → 4.5 Hz (θ Theta) | 4s in : 6s out | 8 min | 7 |
| **Edge** | Focused attention | 10 → 14 Hz (β Beta) | 3s in : 1s hold : 3s out : 1s hold | 6 min | 7 |
| **Flow** | Alpha-beta flow state | 7.83 → 12 Hz (α-β Bridge) | 4s in : 2s hold : 6s out : 2s hold | 10 min | 10 |
| **Deep** | Theta-state / zero-point access | 7.83 → 3.5 Hz (δ-θ Deep) | 4s in : 4s hold : 8s out : 4s hold | 15 min | 13 |

**Ground** uses an extended exhale ratio (4:6) to activate the vagus nerve. **Deep** uses prolonged holds (4:4:8:4) with three escalating silence periods — 4s, 6s, and a final 10-second "Zero Point" — creating progressive contrast that deepens the entrainment effect.

### Unlock Requirements

- **Ground & Edge** — Available immediately
- **Flow** — Requires 7 completed sessions
- **Deep** — Requires 20 completed sessions

---

## Core Concepts

### The Breathing Orb

A `<canvas>` element renders the central orb at 60fps. Its radius oscillates based on a sine function driven by the current protocol frequency:

```
radius = BASE_RADIUS + (amplitude × sin(2π × frequency × elapsed_time))
```

Three concentric glow rings pulse behind the orb with phase-offset delays (0.1s each), creating a ripple effect. The orb color corresponds to the active protocol — cyan (Ground), violet (Edge), fuchsia (Flow), amber (Deep).

### The Node (Silence Phases)

During designated silence phases within each protocol, the orb contracts to 30% of its base size over 1 second, all glow layers fade to zero, and the background transitions to pure black. Breathing cues display "Be still..." and a 528Hz chime marks the transition. The visual effect is designed to feel as though the screen itself has stopped breathing.

Node duration escalates across protocols — 4 seconds in Ground, up to 10 seconds ("The Zero Point") in Deep — rewarding practitioners who progress through the unlock system.

### Coherence Model

Since no physiological sensor is present, coherence is simulated using a deterministic model that creates a responsive, meaningful feedback loop:

- Initializes at 40%
- Drifts upward at +0.3/sec during active entrainment phases
- Random perturbation of ±5 applied every 15 seconds (simulates HRV variability)
- **Node bonus:** +8 if coherence ≥ 60% upon entering silence (rewards deep state)
- **Node penalty:** −3 if coherence < 40% upon entering silence
- All values clamped to [0, 100] and smoothed via exponential moving average (α = 0.15)

### Audio Engine

All audio is synthesized in-browser via the Web Audio API:

| Layer | Description | Specification |
|-------|-------------|---------------|
| Ambient Drone | Subtle low-frequency presence | 60 Hz sine, amplitude 0.05, 3s fade in/out |
| Binaural Tones | Perceived beat at entrainment frequency | Left: 200 Hz, Right: 200 Hz + session frequency |
| Node Chime | Marks silence phase transitions | 528 Hz sine, 0.5s exponential decay |

Audio layers are independently toggleable in Settings. When disabled, no `AudioContext` is created.

### Phase Timeline

The Phase Timeline acts as a session roadmap. Since each protocol is a structured journey rather than a static loop, the timeline visualizes the progression through distinct stages:
- **Baseline:** Initial period to settle into the breathing rhythm.
- **Entrainment:** The core phase where the frequency shifts to target brainwave bands.
- **The Node:** Strategic periods of silence and stillness.
- **Return:** A gentle ramp back to baseline frequency before the session ends.

The component highlights the active phase and tracks elapsed time within that specific segment, providing the user with a sense of "journey progression" throughout the meditation.

---

## User Guide

### Installation

```bash
git clone https://github.com/krish-rm/IntuRhythm.git
cd IntuRhythm
npm install
npm run dev
```

Open **http://localhost:5173** in your browser.

### Session Flow

1. **Select a protocol** from the Home dashboard (recommended) or the Library page.
2. **Countdown** — A 3-2-1 countdown prepares the session.
3. **Follow the orb** — The orb pulses at the protocol frequency. Breathing cues ("Breathe in...", "Breathe out...", "Hold...") guide the breathing cycle.
4. **Monitor coherence** — The coherence gauge reflects session depth. It climbs during sustained entrainment and responds to silence phases.
5. **Experience The Node** — When the protocol enters a silence phase, the screen goes dark and still. Follow the cue: "Be still..."
6. **Completion** — At the end of the session, a summary displays duration, average coherence, and peak coherence. The session is saved to history.

### Controls

| Action | Input |
|--------|-------|
| Pause / Resume | ⏸ button or `Spacebar` |
| Exit session | ✕ button → confirmation dialog |

### Settings (Profile Page)

| Setting | Default | Description |
|---------|---------|-------------|
| Ambient Audio | On | 60 Hz background drone |
| Binaural Tones | Off | Stereo frequency-difference tones |
| Haptic Feedback | Off | Vibration API on supported mobile devices |

### Data

All session data is stored in `localStorage` under the key `intu_rhythm_app_state`. No data leaves the device. Use **Clear All Data** in Settings to reset.

---

## Architecture

### File Structure

```
src/
├── core/
│   ├── engine.ts          # Frequency calculation, sine-wave pulse, breathing cycle logic
│   ├── protocols.ts       # 4 protocol definitions with complete phase arrays
│   ├── sessionRunner.ts   # State machine (IDLE → COUNTDOWN → RUNNING → PAUSED → COMPLETED)
│   ├── coherenceModel.ts  # Simulated HRV coherence with EMA smoothing
│   └── audioEngine.ts     # Web Audio API: drone, binaural tones, node chime
├── components/
│   ├── BreathOrb.tsx      # Canvas-rendered breathing orb (60fps)
│   ├── SessionTimer.tsx   # Countdown + breathing cue display
│   ├── FrequencyMeter.tsx # Current Hz + brainwave band label
│   ├── CoherenceGauge.tsx # Animated coherence bar
│   ├── PhaseTimeline.tsx  # Horizontal phase progress indicator
│   ├── SessionCard.tsx    # Protocol selection card
│   ├── StatsGrid.tsx      # 2×2 dashboard statistics
│   ├── StreakCalendar.tsx  # GitHub-style activity heatmap (12 weeks)
│   ├── Navbar.tsx         # Bottom navigation (Home, Library, Profile)
│   └── AmbientBackground.tsx  # Floating gradient background
├── pages/
│   ├── HomePage.tsx       # Dashboard with greeting, quick-start, stats
│   ├── LibraryPage.tsx    # Protocol browser with lock/unlock state
│   ├── SessionPage.tsx    # Active session (orb, timer, metrics, controls)
│   └── ProfilePage.tsx    # Stats, history, calendar, settings
├── hooks/
│   ├── useAnimationFrame.ts   # requestAnimationFrame loop
│   ├── useSessionRunner.ts    # Session state machine hook
│   └── useLocalStorage.ts     # Typed localStorage hook
├── context/
│   └── AppContext.tsx     # Global state with localStorage persistence
└── types/
    └── index.ts           # TypeScript interfaces and constants
```

### Session State Machine

```
IDLE → COUNTDOWN → RUNNING ⇄ PAUSED → COMPLETED
                  ↓                    ↓
                IDLE (exit)          IDLE (exit)
```

The timer (`setInterval`, 1s) is authoritative. The animation loop (`requestAnimationFrame`) is cosmetic. They operate independently — the timer drives state transitions, the orb renders whatever the current state dictates.

### Tech Stack

| Layer | Technology | Rationale |
|-------|-----------|-----------|
| Framework | Vite + React (TypeScript) | Fast builds, tree-shaking, type safety |
| Styling | Vanilla CSS + custom properties | Full design control, no framework dependency |
| Animation | Canvas API | 60fps sine-wave rendering with glow layers |
| Audio | Web Audio API | Synthesized tones, no external assets |
| State | React Context + useReducer | Lightweight, no external dependency |
| Storage | localStorage | Client-side persistence, offline-capable |
| Routing | React Router v7 | 4 routes |
| Icons | Lucide React | Consistent, minimal icon set |
| Typography | Inter + Space Grotesk (Google Fonts) | Clean body text + distinctive headings |

---

## Deployment

### Vercel (one-click)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fkrish-rm%2FIntuRhythm)

### Manual

```bash
npm run build    # Outputs to dist/
```

Serve the `dist/` directory with any static host.

---

## License

MIT © [krish-rm](https://github.com/krish-rm)
