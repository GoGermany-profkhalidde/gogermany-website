export const SPEAKING_SELF_CHECK_DURATION_SEC = 60;

export type SpeakingTimerStatus = 'idle' | 'running' | 'paused' | 'finished';

export interface SpeakingTimerState {
  remainingSeconds: number;
  durationSeconds: number;
  status: SpeakingTimerStatus;
}

export function createSpeakingTimerState(
  durationSeconds: number = SPEAKING_SELF_CHECK_DURATION_SEC
): SpeakingTimerState {
  const safeDuration = Math.max(1, Math.floor(durationSeconds));
  return {
    remainingSeconds: safeDuration,
    durationSeconds: safeDuration,
    status: 'idle',
  };
}

export function startSpeakingTimer(state: SpeakingTimerState): SpeakingTimerState {
  if (state.status === 'finished' || state.remainingSeconds <= 0) {
    return {
      ...state,
      remainingSeconds: state.durationSeconds,
      status: 'running',
    };
  }
  return {
    ...state,
    status: 'running',
  };
}

export function pauseSpeakingTimer(state: SpeakingTimerState): SpeakingTimerState {
  if (state.status !== 'running') return state;
  return {
    ...state,
    status: 'paused',
  };
}

export function resetSpeakingTimer(state: SpeakingTimerState): SpeakingTimerState {
  return {
    ...state,
    remainingSeconds: state.durationSeconds,
    status: 'idle',
  };
}

export function tickSpeakingTimer(state: SpeakingTimerState): SpeakingTimerState {
  if (state.status !== 'running') return state;
  if (state.remainingSeconds <= 1) {
    return {
      ...state,
      remainingSeconds: 0,
      status: 'finished',
    };
  }
  return {
    ...state,
    remainingSeconds: state.remainingSeconds - 1,
    status: 'running',
  };
}

export function formatSpeakingCountdown(totalSeconds: number): string {
  const clamped = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(clamped / 60);
  const secs = clamped % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

/**
 * Returns elapsed progress ratio between 0 and 1 for compositor-friendly scaleX bar.
 */
export function getSpeakingTimerProgress(state: SpeakingTimerState): number {
  if (state.durationSeconds <= 0) return 1;
  const elapsed = state.durationSeconds - state.remainingSeconds;
  return Math.max(0, Math.min(1, elapsed / state.durationSeconds));
}
