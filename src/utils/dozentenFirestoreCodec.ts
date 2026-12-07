/**
 * Firestore-safe recursive codec for Dozenten-Studio payloads.
 *
 * Firestore strictly rejects:
 * 1) `undefined` values inside maps or arrays
 * 2) Direct nested arrays (arrays as elements of another array, e.g. `tables[].rows: string[][]`)
 *
 * This module losslessly wraps any nested array inside a plain map
 * `{ __ggNestedArray: true, items: [...] }` before Firestore writes and restores
 * it back to native JS arrays on read, while leaving non-plain objects
 * (such as Firestore `FieldValue` / `serverTimestamp()` / `Timestamp` / `Date`) untouched.
 */

export const NESTED_ARRAY_MARKER = '__ggNestedArray' as const;

interface EncodedNestedArray {
  [NESTED_ARRAY_MARKER]: true;
  items: unknown[];
}

function isPlainObject(value: unknown): value is Record<string, unknown> {
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    return false;
  }
  const proto = Object.getPrototypeOf(value);
  return proto === Object.prototype || proto === null;
}

function isEncodedNestedArray(value: unknown): value is EncodedNestedArray {
  if (!isPlainObject(value)) return false;
  return (
    value[NESTED_ARRAY_MARKER] === true &&
    Array.isArray(value.items) &&
    Object.keys(value).length === 2
  );
}

function encodeArray(arr: unknown[]): unknown[] {
  const result: unknown[] = [];
  for (const item of arr) {
    if (item === undefined) continue;
    if (Array.isArray(item)) {
      result.push({
        [NESTED_ARRAY_MARKER]: true,
        items: encodeArray(item),
      });
    } else {
      result.push(encodeFirestoreSafeValue(item));
    }
  }
  return result;
}

/**
 * Recursively strips `undefined` and converts any nested array (array directly
 * inside an array) into a Firestore-safe plain map `{ __ggNestedArray: true, items: [...] }`.
 */
export function encodeFirestoreSafeValue<T>(value: T): T {
  if (Array.isArray(value)) {
    return encodeArray(value) as unknown as T;
  }
  if (isPlainObject(value)) {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value)) {
      if (v !== undefined) {
        out[k] = encodeFirestoreSafeValue(v);
      }
    }
    return out as T;
  }
  return value;
}

/**
 * Recursively restores `{ __ggNestedArray: true, items: [...] }` maps back into
 * native arrays while preserving plain arrays (e.g. from localStorage) untouched.
 */
export function decodeFirestoreSafeValue<T>(value: T): T {
  if (Array.isArray(value)) {
    return value.map((item) => decodeFirestoreSafeValue(item)) as unknown as T;
  }
  if (isEncodedNestedArray(value)) {
    return value.items.map((item) => decodeFirestoreSafeValue(item)) as unknown as T;
  }
  if (isPlainObject(value)) {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value)) {
      out[k] = decodeFirestoreSafeValue(v);
    }
    return out as T;
  }
  return value;
}

/**
 * Recursive detector used in tests and diagnostics to guarantee a Firestore
 * payload contains zero direct nested arrays anywhere in its object graph.
 */
export function hasNestedArray(value: unknown): boolean {
  if (Array.isArray(value)) {
    for (const item of value) {
      if (Array.isArray(item) || hasNestedArray(item)) {
        return true;
      }
    }
    return false;
  }
  if (isPlainObject(value)) {
    for (const v of Object.values(value)) {
      if (hasNestedArray(v)) {
        return true;
      }
    }
  }
  return false;
}
