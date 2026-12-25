"use client";

import { useEffect, useState } from "react";

// One shared clock for the whole list: a single interval, cleaned up on unmount (spec section 9).
export function useNow(intervalMs = 1000): number {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), intervalMs);
    return () => clearInterval(id);
  }, [intervalMs]);
  return now;
}
