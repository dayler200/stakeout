"use client";

import { useSyncExternalStore } from "react";

export type TimeOfDay = "day" | "night";

const emptySubscribe = () => () => {};

export function useTimeOfDay(): TimeOfDay {
  return "day";
}
