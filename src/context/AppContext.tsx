// ============================================================================
// intu-rhythm — App Context (Global State + localStorage persistence)
// PRD Section 7 data model
// ============================================================================

import React, { createContext, useContext, useReducer, useEffect, type ReactNode } from 'react';
import { STORAGE_KEY, DEFAULT_APP_STATE } from '../types';
import type { AppState, SessionRecord, UserPreferences } from '../types';

// ── Actions ────────────────────────────────────────────────────────────────────

type AppAction =
  | { type: 'ADD_SESSION'; payload: SessionRecord }
  | { type: 'UPDATE_PREFERENCES'; payload: Partial<UserPreferences> }
  | { type: 'CLEAR_ALL_DATA' }
  | { type: 'LOAD_STATE'; payload: AppState };

// ── Reducer ────────────────────────────────────────────────────────────────────

function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case 'ADD_SESSION': {
      const newState: AppState = {
        ...state,
        sessions: [...state.sessions, action.payload],
        firstSessionDate: state.firstSessionDate || action.payload.date,
      };
      return newState;
    }
    case 'UPDATE_PREFERENCES':
      return {
        ...state,
        preferences: { ...state.preferences, ...action.payload },
      };
    case 'CLEAR_ALL_DATA':
      return DEFAULT_APP_STATE;
    case 'LOAD_STATE':
      return action.payload;
    default:
      return state;
  }
}

// ── Context ────────────────────────────────────────────────────────────────────

interface AppContextType {
  state: AppState;
  addSession: (session: SessionRecord) => void;
  updatePreferences: (prefs: Partial<UserPreferences>) => void;
  clearAllData: () => void;
  getCompletedSessionCount: () => number;
  getStreakDays: () => number;
  getTotalMinutes: () => number;
  getAverageCoherence: () => number;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

// ── Provider ───────────────────────────────────────────────────────────────────

function loadStateFromStorage(): AppState {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored);
      return {
        ...DEFAULT_APP_STATE,
        ...parsed,
        preferences: { ...DEFAULT_APP_STATE.preferences, ...parsed.preferences },
      };
    }
  } catch {
    // Corrupted state — use default
  }
  return DEFAULT_APP_STATE;
}

function saveStateToStorage(state: AppState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Storage full or unavailable
  }
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(appReducer, DEFAULT_APP_STATE, () => loadStateFromStorage());

  // Persist to localStorage on every state change
  useEffect(() => {
    saveStateToStorage(state);
  }, [state]);

  const addSession = (session: SessionRecord) => {
    dispatch({ type: 'ADD_SESSION', payload: session });
  };

  const updatePreferences = (prefs: Partial<UserPreferences>) => {
    dispatch({ type: 'UPDATE_PREFERENCES', payload: prefs });
  };

  const clearAllData = () => {
    dispatch({ type: 'CLEAR_ALL_DATA' });
  };

  const getCompletedSessionCount = (): number => {
    return state.sessions.filter(s => s.completed).length;
  };

  const getStreakDays = (): number => {
    if (state.sessions.length === 0) return 0;

    const completedDates = [...new Set(
      state.sessions
        .filter(s => s.completed)
        .map(s => new Date(s.date).toDateString())
    )].sort((a, b) => new Date(b).getTime() - new Date(a).getTime());

    if (completedDates.length === 0) return 0;

    let streak = 0;
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    for (let i = 0; i < completedDates.length; i++) {
      const checkDate = new Date(today);
      checkDate.setDate(checkDate.getDate() - i);
      const dateStr = checkDate.toDateString();

      if (completedDates.includes(dateStr)) {
        streak++;
      } else if (i === 0) {
        // Today hasn't been done yet — check if yesterday starts the streak
        continue;
      } else {
        break;
      }
    }

    return streak;
  };

  const getTotalMinutes = (): number => {
    const totalSeconds = state.sessions.reduce((sum, s) => sum + s.durationSeconds, 0);
    return Math.round(totalSeconds / 60 * 10) / 10;
  };

  const getAverageCoherence = (): number => {
    const completed = state.sessions.filter(s => s.completed);
    if (completed.length === 0) return 0;
    const total = completed.reduce((sum, s) => sum + s.averageCoherence, 0);
    return Math.round(total / completed.length);
  };

  const value: AppContextType = {
    state,
    addSession,
    updatePreferences,
    clearAllData,
    getCompletedSessionCount,
    getStreakDays,
    getTotalMinutes,
    getAverageCoherence,
  };

  return React.createElement(AppContext.Provider, { value }, children);
}

export function useAppContext(): AppContextType {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
}
