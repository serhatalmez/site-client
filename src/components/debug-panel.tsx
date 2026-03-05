import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import { useModalStore } from "@/features/modal/store";
import { GameType } from "@/features/site/types";
import { DEBUG_EVENTS, useDebug } from "@/hooks/useDebug";
import { ButtonContexts, ButtonTypes } from "@/types/google";
import {
  trackBet,
  trackButtonClick,
  trackDeposit,
  trackSignup,
} from "@/utils/google";

import DebugContainer, { type DebugTab } from "./debug-container";
import ModalDebugger from "./modal-debugger";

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

const GoogleEventsTest = () => {
  const testButtonClick = () => {
    trackButtonClick({
      button_type: ButtonTypes.PLAY_GAME,
      button_context: ButtonContexts.HOMEPAGE_HERO,
      isKYC: true,
    });
  };

  const testBetEvent = () => {
    const randomTxId = Math.floor(Math.random() * 100000);
    trackBet(randomTxId, 0.05, GameType.ROULETTE, 100);
  };

  const testDepositEvent = () => {
    const randomId = Math.random().toString(36).substring(7);
    trackDeposit({
      id: randomId,
      userId: "test-user-123",
      amount: 50,
      methodId: "null",
      timestamp: new Date().toISOString(),
    });
  };

  const testSignupEvent = () => {
    trackSignup("email");
  };

  return (
    <div className="space-y-3">
      <div className="space-y-2">
        <button
          onClick={testButtonClick}
          className="w-full rounded-sm bg-blue-600 px-3 py-2 text-xs text-white transition-colors hover:bg-blue-700"
        >
          Test Button Click Event
        </button>

        <button
          onClick={testBetEvent}
          className="w-full rounded-sm bg-green-600 px-3 py-2 text-xs text-white transition-colors hover:bg-green-700"
        >
          Test Bet Event (Roulette)
        </button>

        <button
          onClick={testDepositEvent}
          className="w-full rounded-sm bg-purple-600 px-3 py-2 text-xs text-white transition-colors hover:bg-purple-700"
        >
          Test Deposit Event
        </button>

        <button
          onClick={testSignupEvent}
          className="w-full rounded-sm bg-orange-600 px-3 py-2 text-xs text-white transition-colors hover:bg-orange-700"
        >
          Test Signup Event
        </button>
      </div>
    </div>
  );
};

const DebugPanel = () => {
  const { enabled } = useDebug();
  const logContainerRef = useRef<HTMLDivElement>(null);
  const { modals } = useModalStore();

  const [logStream, setLogStream] = useState<
    {
      message: string;
      timestamp: number;
      service?: string;
    }[]
  >([]);

  const [activeTab, setActiveTab] = useState<string>("logs");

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
        <span className="text-[10px] text-gray-500">
          {new Date(log.timestamp).toLocaleTimeString()}
        </span>{" "}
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
  }, [logStream]);

  // Modal debugger content
  const modalDebugContent = useMemo(() => <ModalDebugger />, []);

  // Google events test content
  const googleEventsContent = useMemo(() => <GoogleEventsTest />, []);

  // Tab system
  const tabs: DebugTab[] = useMemo(
    () => [
      {
        id: "logs",
        label: `Logs (${logStream.length})`,
        content: (
          <div ref={logContainerRef} className="space-y-1 text-xs">
            {logDisplay}
          </div>
        ),
      },
      {
        id: "modals",
        label: `Modals (${Object.values(modals).filter(Boolean).length})`,
        content: modalDebugContent,
      },
      {
        id: "google",
        label: "Google Events",
        content: googleEventsContent,
      },
    ],
    [
      logStream.length,
      logDisplay,
      modals,
      modalDebugContent,
      googleEventsContent,
    ],
  );

  const handleTabChange = useCallback((tabId: string) => {
    setActiveTab(tabId);
  }, []);

  const getActionsForTab = useCallback(
    (tabId: string) => {
      if (tabId === "logs") {
        return [
          {
            label: "Clear",
            onClick: clearLog,
            variant: "primary" as const,
          },
        ];
      }

      // Modal actions are handled by the ModalDebugger component
      return [];
    },
    [clearLog],
  );

  return (
    <DebugContainer
      title="Debug Console"
      tabs={tabs}
      defaultTab="logs"
      buttons={getActionsForTab(activeTab)}
      onTabChange={handleTabChange}
      initialSize={{ width: 380, height: 300 }}
      draggable
      resizable
    />
  );
};

export default DebugPanel;
