/**
 * Pure state-transition engine for unified drag-and-drop + click/tap matching
 * exercises (Lesen Teil 1, Lesen Teil 3, Sprachbausteine Teil 2, Grammatik-Zuordnung).
 *
 * Supports:
 * 1. Drag & Drop from the right option bank onto any left "Antwort hier ablegen" dropzone.
 * 2. Tap right option -> Tap left dropzone (ideal on mobile/touchscreens).
 * 3. Tap left dropzone -> Tap right option (focus-first workflow).
 * 4. Automatic 1-to-1 deduplication (moving an option to a new slot clears its old slot),
 *    with configurable repeatable options (e.g. 'x' in Lesen Teil 3).
 */

export interface DropAssignmentState<S extends string = string, O extends string = string> {
  answers: Record<S, O>;
  activeSlotKey: S | null;
  pendingOptionKey: O | null;
}

export interface DropAssignmentOptions<O extends string = string> {
  /** Option keys that may be placed into multiple slots simultaneously (e.g. ['x'] in Lesen Teil 3). */
  allowDuplicateOptionKeys?: readonly O[];
}

export function assignOptionToSlot<S extends string, O extends string>(
  answers: Record<S, O>,
  slotKey: S,
  optionKey: O,
  options?: DropAssignmentOptions<O>
): Record<S, O> {
  const allowDuplicates = options?.allowDuplicateOptionKeys ?? [];
  const canDuplicate = allowDuplicates.includes(optionKey);

  const next = { ...answers };
  if (!canDuplicate) {
    for (const existingSlot of Object.keys(next) as S[]) {
      if (existingSlot !== slotKey && next[existingSlot] === optionKey) {
        delete next[existingSlot];
      }
    }
  }
  next[slotKey] = optionKey;
  return next;
}

export function clearSlotAssignment<S extends string, O extends string>(
  answers: Record<S, O>,
  slotKey: S
): Record<S, O> {
  if (!(slotKey in answers)) return answers;
  const next = { ...answers };
  delete next[slotKey];
  return next;
}

export function findSlotsUsingOption<S extends string, O extends string>(
  answers: Record<S, O>,
  optionKey: O
): S[] {
  const slots: S[] = [];
  for (const key of Object.keys(answers) as S[]) {
    if (answers[key] === optionKey) {
      slots.push(key);
    }
  }
  return slots;
}

export function handleDropOnSlot<S extends string, O extends string>(
  state: DropAssignmentState<S, O>,
  targetSlotKey: S,
  droppedOptionKey: O,
  options?: DropAssignmentOptions<O>
): DropAssignmentState<S, O> {
  return {
    answers: assignOptionToSlot(state.answers, targetSlotKey, droppedOptionKey, options),
    activeSlotKey: null,
    pendingOptionKey: null,
  };
}

export function handleSlotClick<S extends string, O extends string>(
  state: DropAssignmentState<S, O>,
  clickedSlotKey: S,
  options?: DropAssignmentOptions<O>
): DropAssignmentState<S, O> {
  // Workflow 2: User already selected an option on the right -> drop it right into this slot
  if (state.pendingOptionKey !== null) {
    return {
      answers: assignOptionToSlot(state.answers, clickedSlotKey, state.pendingOptionKey, options),
      activeSlotKey: null,
      pendingOptionKey: null,
    };
  }

  // If slot already has an assigned answer, clicking the slot clears it and marks slot ready
  if (state.answers[clickedSlotKey] !== undefined) {
    return {
      answers: clearSlotAssignment(state.answers, clickedSlotKey),
      activeSlotKey: clickedSlotKey,
      pendingOptionKey: null,
    };
  }

  // Workflow 1: Toggle focus on an empty slot so tapping an option on the right fills it
  return {
    answers: state.answers,
    activeSlotKey: state.activeSlotKey === clickedSlotKey ? null : clickedSlotKey,
    pendingOptionKey: null,
  };
}

export function handleBankOptionClick<S extends string, O extends string>(
  state: DropAssignmentState<S, O>,
  clickedOptionKey: O,
  options?: DropAssignmentOptions<O>
): DropAssignmentState<S, O> {
  // Workflow 1: A left slot is already focused -> place immediately into that slot
  if (state.activeSlotKey !== null) {
    return {
      answers: assignOptionToSlot(state.answers, state.activeSlotKey, clickedOptionKey, options),
      activeSlotKey: null,
      pendingOptionKey: null,
    };
  }

  // Toggle off if clicking the already-pending option
  if (state.pendingOptionKey === clickedOptionKey) {
    return {
      answers: state.answers,
      activeSlotKey: null,
      pendingOptionKey: null,
    };
  }

  // Workflow 2: Select this option as pending so user can tap any "Antwort hier ablegen" slot
  return {
    answers: state.answers,
    activeSlotKey: null,
    pendingOptionKey: clickedOptionKey,
  };
}

export function resetDropAssignmentState<S extends string, O extends string>(): DropAssignmentState<
  S,
  O
> {
  return {
    answers: {} as Record<S, O>,
    activeSlotKey: null,
    pendingOptionKey: null,
  };
}

/**
 * Ergonomic adapter shape using `assignments` field + optional repeatable key array
 * (used by TelcB2OfficialExamView and TelcLevelExamRunner).
 */
export interface DropSelectionState {
  assignments: Record<string, string>;
  activeSlotKey: string | null;
  pendingOptionKey: string | null;
}

export function createDropSelectionState(
  assignments: Record<string, string> = {}
): DropSelectionState {
  return {
    assignments: { ...assignments },
    activeSlotKey: null,
    pendingOptionKey: null,
  };
}

export function getOptionUsageSlots(
  assignments: Record<string, string>,
  optionKey: string
): string[] {
  return findSlotsUsingOption(assignments, optionKey);
}

export function applyOptionDrop(
  state: DropSelectionState,
  targetSlotKey: string,
  droppedOptionKey: string,
  allowDuplicateOptionKeys?: readonly string[]
): DropSelectionState {
  const next = handleDropOnSlot(
    {
      answers: state.assignments,
      activeSlotKey: state.activeSlotKey,
      pendingOptionKey: state.pendingOptionKey,
    },
    targetSlotKey,
    droppedOptionKey,
    allowDuplicateOptionKeys ? { allowDuplicateOptionKeys } : undefined
  );
  return {
    assignments: next.answers,
    activeSlotKey: next.activeSlotKey,
    pendingOptionKey: next.pendingOptionKey,
  };
}

export function applySlotClick(
  state: DropSelectionState,
  clickedSlotKey: string,
  allowDuplicateOptionKeys?: readonly string[]
): DropSelectionState {
  const next = handleSlotClick(
    {
      answers: state.assignments,
      activeSlotKey: state.activeSlotKey,
      pendingOptionKey: state.pendingOptionKey,
    },
    clickedSlotKey,
    allowDuplicateOptionKeys ? { allowDuplicateOptionKeys } : undefined
  );
  return {
    assignments: next.answers,
    activeSlotKey: next.activeSlotKey,
    pendingOptionKey: next.pendingOptionKey,
  };
}

export function applyBankOptionClick(
  state: DropSelectionState,
  clickedOptionKey: string,
  allowDuplicateOptionKeys?: readonly string[]
): DropSelectionState {
  const next = handleBankOptionClick(
    {
      answers: state.assignments,
      activeSlotKey: state.activeSlotKey,
      pendingOptionKey: state.pendingOptionKey,
    },
    clickedOptionKey,
    allowDuplicateOptionKeys ? { allowDuplicateOptionKeys } : undefined
  );
  return {
    assignments: next.answers,
    activeSlotKey: next.activeSlotKey,
    pendingOptionKey: next.pendingOptionKey,
  };
}

export function clearSlotSelection(
  state: DropSelectionState,
  slotKey: string
): DropSelectionState {
  return {
    assignments: clearSlotAssignment(state.assignments, slotKey),
    activeSlotKey: slotKey,
    pendingOptionKey: null,
  };
}

