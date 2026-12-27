"use client";

import React, { createContext, useContext, useState } from "react";
import { playLampSwitch } from "@/lib/soundEffects";

interface DeskThemeContextValue {
  lampLit: boolean;
  soundEnabled: boolean;
  toggleLamp: () => void;
  toggleSound: () => void;
}

const DeskThemeContext = createContext<DeskThemeContextValue>({
  lampLit: false,
  soundEnabled: true,
  toggleLamp: () => {},
  toggleSound: () => {},
});

export function DeskThemeProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [lampLit, setLampLit] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);

  const toggleLamp = () => {
    playLampSwitch(soundEnabled);
    setLampLit((prev) => !prev);
  };

  const toggleSound = () => {
    setSoundEnabled((prev) => !prev);
  };

  return (
    <DeskThemeContext.Provider
      value={{ lampLit, soundEnabled, toggleLamp, toggleSound }}
    >
      <div className="paper-surface relative min-h-screen w-full overflow-x-clip text-[#171717]">
        {children}
      </div>
    </DeskThemeContext.Provider>
  );
}

export function useDeskTheme() {
  return useContext(DeskThemeContext);
}
