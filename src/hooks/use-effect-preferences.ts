"use client";

import { useEffect, useState } from "react";

type EffectPreferences = {
  hasFinePointer: boolean;
  prefersReducedMotion: boolean;
};

const defaultPreferences: EffectPreferences = {
  hasFinePointer: false,
  prefersReducedMotion: false,
};

export default function useEffectPreferences() {
  const [preferences, setPreferences] =
    useState<EffectPreferences>(defaultPreferences);

  useEffect(() => {
    const finePointerMedia = window.matchMedia("(pointer: fine)");
    const reducedMotionMedia = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    const updatePreferences = () => {
      setPreferences({
        hasFinePointer: finePointerMedia.matches,
        prefersReducedMotion: reducedMotionMedia.matches,
      });
    };

    updatePreferences();

    finePointerMedia.addEventListener("change", updatePreferences);
    reducedMotionMedia.addEventListener("change", updatePreferences);

    return () => {
      finePointerMedia.removeEventListener(
        "change",
        updatePreferences
      );
      reducedMotionMedia.removeEventListener(
        "change",
        updatePreferences
      );
    };
  }, []);

  return preferences;
}
