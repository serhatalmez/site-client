"use client";

import { useCallback, useEffect, useState } from "react";

// Custom events for debug state management
export const DEBUG_EVENTS = {
  TOGGLE: "debug:toggle",
  STATE_CHANGE: "debug:state-change",
  LOG: "debug:log",
} as const;

// Helper to get current debug state from localStorage
const getDebugState = () => localStorage.getItem("debug") === "true";

const useDebug = (service?: string) => {
  const [debug, setDebug] = useState(getDebugState);

  // Listen for debug state changes from other components
  useEffect(() => {
    const handleStateChange = (event: CustomEvent<{ enabled: boolean }>) => {
      setDebug(event.detail.enabled);
    };

    window.addEventListener(
      DEBUG_EVENTS.STATE_CHANGE,
      handleStateChange as EventListener,
    );
  }, [debug]);

  const log = useCallback(
    (message: string) => {
      // Dispatch log event so all components can receive it
      window.dispatchEvent(
        new CustomEvent(DEBUG_EVENTS.LOG, {
          detail: { message: message, service },
        }),
      );
    },
    [service],
  );

  const toggle = useCallback(() => {
    const newDebugState = !getDebugState();
    localStorage.setItem("debug", newDebugState.toString());

    // Dispatch state change event to notify all components
    window.dispatchEvent(
      new CustomEvent(DEBUG_EVENTS.STATE_CHANGE, {
        detail: { enabled: newDebugState },
      }),
    );

    // Log the toggle action
    if (newDebugState) {
      log(`Debug mode ${newDebugState ? "enabled" : "disabled"}`);
    }
  }, [log]);

  return { enabled: debug, toggle, log };
};

export { useDebug };
