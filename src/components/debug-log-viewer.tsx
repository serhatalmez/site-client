import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import { DEBUG_EVENTS, useDebug } from "@/hooks/useDebug";

import DebugContainer from "./debug-container";

// Function to generate consistent colors from service name
const generateColorFromService = (serviceName: string): string => {
  if (!serviceName) return "#9CA3AF"; // gray-400 equivalent

  // Multi-stage hash for better distribution
  let hash1 = 0;
  let hash2 = 0;

  for (let i = 0; i < serviceName.length; i++) {
    const char = serviceName.charCodeAt(i);
    // First hash with different multipliers
    hash1 = ((hash1 << 5) + hash1 + char * 37) & 0x7fffffff;
    // Second hash with position and character weighting
    hash2 = ((hash2 << 3) + hash2 + char * (i * 7 + 23)) & 0x7fffffff;
  }

  // Combine both hashes with XOR for better distribution
  const finalHash = (hash1 ^ hash2) + serviceName.length * 41;

  // Use golden ratio for better hue distribution (avoid clustering)
  const goldenRatio = 0.618033988749;
  const hue = Math.floor(((finalHash * goldenRatio) % 1) * 360);

  // Vary saturation slightly based on hash to add more distinction
  const saturation = 65 + (finalHash % 20); // 65-85% saturation
  const lightness = 60 + (finalHash % 15); // 60-75% lightness

  return `hsl(${hue}, ${saturation}%, ${lightness}%)`;
};

const DebugLogViewer = () => {
  const { enabled, toggle } = useDebug();
  const logContainerRef = useRef<HTMLDivElement>(null);

  const [logStream, setLogStream] = useState<
    {
      message: string;
      timestamp: number;
      service?: string;
    }[]
  >([]);

  const [showTimestamps, setShowTimestamps] = useState(true);

  // Listen for debug state changes from other components
  useEffect(() => {
    const handleLog = (
      event: CustomEvent<{ message: string; service?: string }>,
    ) => {
      if (enabled) {
        setLogStream((prev) =>
          [
            ...prev,
            {
              service: event.detail.service,
              message: event.detail.message,
              timestamp: Date.now(),
            },
          ].slice(-100),
        );
      }
    };

    window.addEventListener(DEBUG_EVENTS.LOG, handleLog as EventListener);

    return () => {
      window.removeEventListener(DEBUG_EVENTS.LOG, handleLog as EventListener);
    };
  }, [enabled]);

  const clearLog = useCallback(() => {
    setLogStream([]);
  }, []);

  const buttons = useMemo(
    () => [
      {
        label: "Clear",
        onClick: clearLog,
        variant: "primary" as const,
      },
      {
        label: "Disable",
        onClick: toggle,
        variant: "danger" as const,
      },
    ],
    [clearLog, toggle],
  );

  const toggles = useMemo(
    () => [
      {
        label: "Show Timestamps",
        checked: showTimestamps,
        onChange: setShowTimestamps,
      },
    ],
    [showTimestamps, setShowTimestamps],
  );

  // Memoized log display to prevent unnecessary re-renders of individual log items
  const logDisplay = useMemo(() => {
    if (logStream.length === 0) {
      return <div className="text-gray-500">No logs available.</div>;
    }

    return logStream.map((log, index) => (
      <div
        key={`${log.timestamp}-${index}`}
        className="whitespace-pre-wrap leading-relaxed"
      >
        {showTimestamps && (
          <>
            <span className="text-[10px] text-gray-500">
              {new Date(log.timestamp).toLocaleTimeString()}
            </span>{" "}
          </>
        )}
        {log.service && (
          <span
            className="font-mono text-[10px]"
            style={{ color: generateColorFromService(log.service) }}
          >
            [{log.service}]{" "}
          </span>
        )}
        <span className="text-gray-300">{log.message}</span>
      </div>
    ));
  }, [logStream, showTimestamps]);

  return (
    <DebugContainer
      draggable
      resizable={false}
      title="Debug Log"
      toggles={toggles}
      buttons={buttons}
    >
      <div ref={logContainerRef} className="space-y-1 text-xs">
        {logDisplay}
      </div>
    </DebugContainer>
  );
};

export default DebugLogViewer;
