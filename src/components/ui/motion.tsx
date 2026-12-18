"use client";

import { useSyncExternalStore } from "react";

const noop = () => () => {};

/** True after the first client render — use before reading persisted stores. */
export function useHydrated() {
  return useSyncExternalStore(noop, () => true, () => false);
}
