"use client";

import { useEffect } from "react";
import { captureAdSource } from "@/lib/ad-source";

/** Reads the ad click id and campaign tags off the landing address, once (fix 3). */
export function AdSource() {
  useEffect(() => captureAdSource(), []);
  return null;
}
