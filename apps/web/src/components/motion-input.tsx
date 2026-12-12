"use client";

import type { ReactNode } from "react";

// Capture the initiating input before navigation transfers focus. Click also
// covers keyboard and assistive activation replayed during hydration.
const setKeyboard = (keyboard: boolean) => {
  document.documentElement.toggleAttribute("data-keyboard", keyboard);
};

export const MotionBody = ({ children }: { children: ReactNode }) => (
  <body
    onKeyDownCapture={() => {
      setKeyboard(true);
    }}
    onPointerDownCapture={() => {
      setKeyboard(false);
    }}
    onClickCapture={(event) => {
      // Firefox can report a click count of one for Enter. Only a real
      // pointerdown should clear the keyboard preference.
      if (event.detail === 0) {
        setKeyboard(true);
      }
    }}
  >
    {children}
  </body>
);
