import test from 'node:test';
import assert from 'node:assert/strict';
import {
  applyBankOptionClick,
  applyOptionDrop,
  applySlotClick,
  assignOptionToSlot,
  clearSlotAssignment,
  clearSlotSelection,
  createDropSelectionState,
  findSlotsUsingOption,
  getOptionUsageSlots,
  handleBankOptionClick,
  handleDropOnSlot,
  handleSlotClick,
  resetDropAssignmentState,
} from './interactiveDropLogic';

test('assignOptionToSlot enforces 1-to-1 uniqueness by default', () => {
  let answers: Record<string, string> = {};
  answers = assignOptionToSlot<string, string>(answers, '1', 'c');
  assert.deepEqual(answers, { '1': 'c' });

  // Moving 'c' to slot 3 clears slot 1
  answers = assignOptionToSlot<string, string>(answers, '3', 'c');
  assert.deepEqual(answers, { '3': 'c' });
});

test('assignOptionToSlot allows duplicate keys when configured (e.g. X in Lesen Teil 3)', () => {
  let answers: Record<string, string> = {};
  answers = assignOptionToSlot(answers, '11', 'x', { allowDuplicateOptionKeys: ['x'] });
  answers = assignOptionToSlot(answers, '14', 'x', { allowDuplicateOptionKeys: ['x'] });
  answers = assignOptionToSlot(answers, '12', 'b', { allowDuplicateOptionKeys: ['x'] });
  answers = assignOptionToSlot(answers, '15', 'b', { allowDuplicateOptionKeys: ['x'] });

  assert.deepEqual(answers, {
    '11': 'x',
    '14': 'x',
    '15': 'b',
  });
  assert.deepEqual(findSlotsUsingOption(answers, 'x'), ['11', '14']);
});

test('Workflow 2 (Mobile Tap): tap right option -> tap left dropzone places answer', () => {
  let state = resetDropAssignmentState<string, string>();
  state = handleBankOptionClick(state, 'd');
  assert.equal(state.pendingOptionKey, 'd');
  assert.equal(state.activeSlotKey, null);

  state = handleSlotClick(state, '2');
  assert.deepEqual(state.answers, { '2': 'd' });
  assert.equal(state.pendingOptionKey, null);
  assert.equal(state.activeSlotKey, null);
});

test('Workflow 1 (Slot-first Tap): tap left dropzone -> tap right option places answer', () => {
  let state = resetDropAssignmentState<string, string>();
  state = handleSlotClick(state, '1');
  assert.equal(state.activeSlotKey, '1');

  state = handleBankOptionClick(state, 'a');
  assert.deepEqual(state.answers, { '1': 'a' });
  assert.equal(state.activeSlotKey, null);
  assert.equal(state.pendingOptionKey, null);
});

test('Clicking a filled slot frees the option back to the bank and activates the slot', () => {
  let state = resetDropAssignmentState<string, string>();
  state = handleDropOnSlot(state, '1', 'e');
  assert.deepEqual(state.answers, { '1': 'e' });

  state = handleSlotClick(state, '1');
  assert.deepEqual(state.answers, {});
  assert.equal(state.activeSlotKey, '1');
});

test('Drag & Drop replaces existing answer and clears pending/active state', () => {
  let state = resetDropAssignmentState<string, string>();
  state = handleBankOptionClick(state, 'b');
  state = handleDropOnSlot(state, '1', 'f');
  assert.deepEqual(state.answers, { '1': 'f' });
  assert.equal(state.pendingOptionKey, null);
  assert.equal(state.activeSlotKey, null);

  // Replace slot 1 with 'g'
  state = handleDropOnSlot(state, '1', 'g');
  assert.deepEqual(state.answers, { '1': 'g' });
});

test('clearSlotAssignment safely removes a single slot without touching others', () => {
  const initial: Record<string, string> = { '1': 'a', '2': 'b' };
  const next = clearSlotAssignment<string, string>(initial, '1');
  assert.deepEqual(next, { '2': 'b' });
  assert.equal(clearSlotAssignment<string, string>(next, '9'), next);
});

test('DropSelectionState adapters support drag-drop, tap-to-place, duplicate X, and clearing', () => {
  let st = createDropSelectionState();
  st = applyBankOptionClick(st, 'x', ['x']);
  st = applySlotClick(st, '11', ['x']);
  st = applyOptionDrop(st, '14', 'x', ['x']);
  assert.deepEqual(getOptionUsageSlots(st.assignments, 'x'), ['11', '14']);
  st = clearSlotSelection(st, '11');
  assert.deepEqual(st.assignments, { '14': 'x' });
});
