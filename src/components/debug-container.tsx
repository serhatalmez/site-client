import {
  type ReactNode,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

import { useDebug } from "@/hooks/useDebug";
import { cn } from "@/lib/utils";

interface KeyValuePair {
  key: string;
  value: unknown;
  type?:
    | "string"
    | "number"
    | "boolean"
    | "object"
    | "array"
    | "function"
    | "undefined"
    | "null";
}

interface DebugToggle {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}

interface DebugButton {
  label: string;
  onClick: () => void;
  variant?: "primary" | "secondary" | "danger";
  disabled?: boolean;
}

export interface DebugTab {
  id: string;
  label: string;
  content: ReactNode;
  badge?: number | string;
}

const getValueType = (value: unknown): KeyValuePair["type"] => {
  if (value === null) return "null";
  if (value === undefined) return "undefined";
  if (Array.isArray(value)) return "array";
  return typeof value as KeyValuePair["type"];
};

function formatValue(value: unknown): string {
  if (value === null) return "null";
  if (value === undefined) return "undefined";
  if (typeof value === "string") return `"${value}"`;
  if (typeof value === "function") return value.name || "anonymous function";
  if (typeof value === "object" && value !== null) {
    try {
      return JSON.stringify(value, null, 2);
    } catch {
      return "[Object]";
    }
  }
  return String(value);
}

const getTypeColor = (type: KeyValuePair["type"]): string => {
  switch (type) {
    case "string":
      return "text-green-400";
    case "number":
      return "text-blue-400";
    case "boolean":
      return "text-purple-400";
    case "object":
      return "text-yellow-400";
    case "array":
      return "text-orange-400";
    case "function":
      return "text-pink-400";
    case "undefined":
      return "text-gray-500";
    case "null":
      return "text-gray-600";
    default:
      return "text-white";
  }
};

const KeyValueDisplay = ({
  data,
}: {
  data: Record<string, unknown> | KeyValuePair[];
}) => {
  const pairs: KeyValuePair[] = Array.isArray(data)
    ? data
    : Object.entries(data).map(([key, value]) => ({
        key,
        value,
        type: getValueType(value),
      }));

  return (
    <div className="space-y-1">
      {pairs.map(({ key, value, type }, index) => {
        const valueType = type || getValueType(value);
        return (
          <div key={`${key}-${index}`} className="flex gap-2 truncate text-xs">
            <span className="min-w-0 shrink-0 font-medium text-gray-300">
              {key}:
            </span>
            <span
              className={cn(
                "break-all font-mono truncate",
                getTypeColor(valueType),
              )}
            >
              {formatValue(value)}
            </span>
            <span className="shrink-0 text-[10px] text-gray-500">
              ({valueType})
            </span>
          </div>
        );
      })}
    </div>
  );
};

interface DebugContainerProps {
  draggable?: boolean;
  resizable?: boolean;
  children?: ReactNode;
  className?: string;
  data?: Record<string, unknown> | KeyValuePair[];
  title?: string;
  toggles?: DebugToggle[];
  buttons?: DebugButton[];
  initialSize?: { width: number | "auto"; height: number | "auto" };
  // Tab functionality
  tabs?: DebugTab[];
  defaultTab?: string;
  onTabChange?: (tabId: string) => void;
}

const DebugContainer = ({
  draggable = false,
  resizable = true,
  children,
  className,
  data,
  title = "Debug Panel",
  toggles,
  buttons,
  initialSize = { width: 320, height: "auto" },
  tabs,
  defaultTab,
  onTabChange,
}: DebugContainerProps) => {
  const { enabled, toggle: toggleDebug } = useDebug();
  const containerRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);

  // State management
  const [isExpanded, setIsExpanded] = useState(true);
  const [position, setPosition] = useState({ x: 20, y: 20 });
  const [size, setSize] = useState(initialSize);
  const [isDragging, setIsDragging] = useState(false);
  const [isResizing, setIsResizing] = useState(false);
  const [resizeDirection, setResizeDirection] = useState<string>("");
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [resizeStart, setResizeStart] = useState({
    x: 0,
    y: 0,
    width: 0,
    height: 0,
    startX: 0,
    startY: 0,
  });

  // Tab management
  const [activeTab, setActiveTab] = useState<string>(
    defaultTab || tabs?.[0]?.id || "",
  );

  const handleTabChange = useCallback(
    (tabId: string) => {
      setActiveTab(tabId);
      onTabChange?.(tabId);
    },
    [onTabChange],
  );

  // Enhanced buttons with debug toggle
  const enhancedButtons = useMemo(() => {
    const baseButtons = buttons || [];
    if (tabs && tabs.length > 0) {
      return [
        ...baseButtons,
        {
          label: "Close Debug",
          onClick: toggleDebug,
          variant: "danger" as const,
        },
      ];
    }
    return baseButtons;
  }, [buttons, tabs, toggleDebug]);

  const activeTabData = useMemo(
    () => tabs?.find((tab) => tab.id === activeTab),
    [tabs, activeTab],
  );

  // Convert "auto" height to actual pixel value for resizing
  useEffect(() => {
    if (
      resizable &&
      size.height === "auto" &&
      containerRef.current &&
      isExpanded
    ) {
      const actualHeight = containerRef.current.offsetHeight;
      if (actualHeight > 0) {
        setSize((prev) => ({ ...prev, height: actualHeight }));
      }
    }
  }, [resizable, size.height, isExpanded]);

  // Memoized styles for performance
  const containerStyle = useMemo(
    () => ({
      fontFamily: "monospace",
      width: resizable ? `${size.width}px` : "auto",
      height: resizable && isExpanded ? `${size.height}px` : "auto",
      minWidth: "200px",
      minHeight: isExpanded ? "120px" : "auto",
      maxWidth: "800px",
      maxHeight: "500px",
      ...(draggable && {
        position: "fixed" as const,
        transform: `translate(${position.x}px, ${position.y}px)`,
      }),
    }),
    [
      draggable,
      resizable,
      position.x,
      position.y,
      size.width,
      size.height,
      isExpanded,
    ],
  );

  // Optimized drag handler
  const handleTitleMouseDown = useCallback(
    (e: React.MouseEvent) => {
      if (!draggable || isResizing) return;
      e.preventDefault();
      setIsDragging(true);
      setDragStart({
        x: e.clientX - position.x,
        y: e.clientY - position.y,
      });
    },
    [draggable, isResizing, position.x, position.y],
  );

  // Optimized resize handler
  const handleResizeMouseDown = useCallback(
    (e: React.MouseEvent, direction: string) => {
      if (!resizable || isDragging) return;
      e.preventDefault();
      e.stopPropagation();

      // Convert auto dimensions to actual pixel values before resizing
      const currentWidth =
        typeof size.width === "number"
          ? size.width
          : containerRef.current?.offsetWidth || 320;
      const currentHeight =
        typeof size.height === "number"
          ? size.height
          : containerRef.current?.offsetHeight || 200;

      setIsResizing(true);
      setResizeDirection(direction);
      setResizeStart({
        x: e.clientX,
        y: e.clientY,
        width: currentWidth,
        height: currentHeight,
        startX: position.x,
        startY: position.y,
      });
    },
    [resizable, isDragging, size.width, size.height, position.x, position.y],
  );

  // Global mouse events for dragging and resizing
  useEffect(() => {
    if (!isDragging && !isResizing) return;

    const handleGlobalMouseMove = (e: MouseEvent) => {
      if (isDragging && !isResizing) {
        setPosition({
          x: e.clientX - dragStart.x,
          y: e.clientY - dragStart.y,
        });
      } else if (isResizing && !isDragging) {
        const deltaX = e.clientX - resizeStart.x;
        const deltaY = e.clientY - resizeStart.y;

        let newWidth = resizeStart.width;
        let newHeight = resizeStart.height;
        let newX = position.x;
        let newY = position.y;

        if (resizeDirection.includes("e")) {
          newWidth = Math.max(200, Math.min(800, resizeStart.width + deltaX));
        }
        if (resizeDirection.includes("w")) {
          const widthChange = Math.max(
            200,
            Math.min(800, resizeStart.width - deltaX),
          );
          if (widthChange !== newWidth) {
            newWidth = widthChange;
            newX = resizeStart.startX + (resizeStart.width - newWidth);
          }
        }
        if (resizeDirection.includes("s")) {
          newHeight = Math.max(120, Math.min(600, resizeStart.height + deltaY));
        }
        if (resizeDirection.includes("n")) {
          const heightChange = Math.max(
            120,
            Math.min(600, resizeStart.height - deltaY),
          );
          if (heightChange !== newHeight) {
            newHeight = heightChange;
            newY = resizeStart.startY + (resizeStart.height - newHeight);
          }
        }

        setSize({ width: newWidth, height: newHeight });
        setPosition({ x: newX, y: newY });
      }
    };

    const handleGlobalMouseUp = () => {
      setIsDragging(false);
      setIsResizing(false);
      setResizeDirection("");
    };

    document.addEventListener("mousemove", handleGlobalMouseMove);
    document.addEventListener("mouseup", handleGlobalMouseUp);

    return () => {
      document.removeEventListener("mousemove", handleGlobalMouseMove);
      document.removeEventListener("mouseup", handleGlobalMouseUp);
    };
  }, [
    isDragging,
    isResizing,
    dragStart,
    resizeStart,
    resizeDirection,
    position,
  ]);

  // Memoized toggle list for performance
  const toggleList = useMemo(
    () =>
      toggles?.map((toggle, index) => (
        <label
          key={`${toggle.label}-${index}`}
          className="flex items-center gap-2 text-xs"
        >
          <input
            type="checkbox"
            checked={toggle.checked}
            onChange={(e) => toggle.onChange(e.target.checked)}
            className="size-3 rounded-sm border-dark-3 bg-dark-2 text-primary focus:ring-primary"
          />
          {toggle.label}
        </label>
      )) || [],
    [toggles],
  );

  // Memoized button list for performance
  const buttonList = useMemo(() => {
    const buttonsToUse = tabs && tabs.length > 0 ? enhancedButtons : buttons;
    if (!buttonsToUse || buttonsToUse.length === 0) return null;

    const getButtonStyles = (variant: DebugButton["variant"] = "secondary") => {
      const baseStyles =
        "px-2 py-1 text-xs font-medium rounded-sm transition-colors disabled:opacity-50 disabled:cursor-not-allowed";
      switch (variant) {
        case "primary":
          return `${baseStyles} bg-blue-600 hover:bg-blue-700 text-white`;
        case "danger":
          return `${baseStyles} bg-red-600 hover:bg-red-700 text-white`;
        default:
          return `${baseStyles} bg-gray-600 hover:bg-gray-700 text-white`;
      }
    };

    return (
      <div className="flex flex-wrap gap-2">
        {buttonsToUse.map((button, index) => (
          <button
            key={`${button.label}-${index}`}
            onClick={button.onClick}
            disabled={button.disabled}
            className={getButtonStyles(button.variant)}
          >
            {button.label}
          </button>
        ))}
      </div>
    );
  }, [buttons, enhancedButtons, tabs]);

  if (!enabled) return null;

  return (
    <div
      ref={containerRef}
      className={cn(
        "bg-dark-1/50 border border-dark-1 rounded-md backdrop-blur-xs z-50 pointer-events-auto text-gray-300 relative",
        isDragging && "shadow-xl",
        isResizing && "shadow-lg select-none",
        className,
      )}
      style={containerStyle}
    >
      {/* Sticky Title Bar */}
      <div
        ref={titleRef}
        className={cn(
          "sticky top-0 z-10 flex items-center justify-between rounded-t-md border-b border-dark-1 bg-dark-1/80 px-3 py-2 backdrop-blur-xs",
          draggable &&
            !isResizing &&
            (isDragging ? "cursor-grabbing" : "cursor-grab"),
          isResizing && "cursor-not-allowed",
        )}
        onMouseDown={handleTitleMouseDown}
      >
        {title && (
          <div className="truncate text-xs font-bold text-gray-200">
            {title}
          </div>
        )}
        <div className="flex shrink-0 items-center gap-2">
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="p-1 text-xs text-gray-400 transition-colors hover:text-gray-200"
            type="button"
          >
            {isExpanded ? "−" : "+"}
          </button>
          {draggable && <div className="text-xs text-gray-500">⋮⋮</div>}
        </div>
      </div>

      {/* Content Area */}
      <div
        className={cn(
          "transition-all duration-200 ease-out",
          isExpanded ? "opacity-100" : "h-0 opacity-0",
          resizable && isExpanded ? "overflow-auto" : "overflow-auto",
        )}
        style={{
          height:
            resizable && isExpanded && typeof size.height === "number"
              ? `${size.height - 40}px`
              : isExpanded
                ? "auto"
                : "0",
          maxHeight: !resizable && isExpanded ? "460px" : undefined,
        }}
      >
        <div className="p-3">
          {data && <KeyValueDisplay data={data} />}
          {toggles && toggles.length > 0 && (
            <div className={cn(data && "mt-3 border-t border-gray-600 pt-3")}>
              <div className="space-y-2">{toggleList}</div>
            </div>
          )}

          {/* Tab Navigation */}
          {tabs && tabs.length > 1 && (
            <div
              className={cn(
                "mb-3 flex border-b border-gray-600",
                (data || (toggles && toggles.length > 0)) &&
                  "mt-3 border-t border-gray-600 pt-3",
              )}
            >
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => handleTabChange(tab.id)}
                  className={cn(
                    "relative px-3 py-1 text-xs font-medium transition-colors",
                    activeTab === tab.id
                      ? "border-b-2 border-blue-400 text-blue-400"
                      : "text-gray-400 hover:text-gray-200",
                  )}
                >
                  {tab.label}
                  {tab.badge !== undefined && (
                    <span className="ml-1 rounded-full bg-blue-600 px-1.5 py-0.5 text-[10px] text-white">
                      {tab.badge}
                    </span>
                  )}
                </button>
              ))}
            </div>
          )}

          {/* Tab Content or Children */}
          {tabs && tabs.length > 0 ? (
            <div className="min-h-0 flex-1 overflow-hidden">
              {activeTabData?.content}
            </div>
          ) : (
            children && (
              <div
                className={cn(
                  (data || (toggles && toggles.length > 0)) &&
                    "mt-3 border-t border-gray-600 pt-3",
                )}
              >
                {children}
              </div>
            )
          )}
          {buttonList && (
            <div
              className={cn(
                "sticky bottom-0 bg-dark-1/90 backdrop-blur-xs border-t border-gray-600 p-2 -m-3 mt-3 rounded-b-md",
                (data || (toggles && toggles.length > 0) || children) && "mt-3",
              )}
            >
              {buttonList}
            </div>
          )}
        </div>
      </div>

      {/* Resize Handles */}
      {resizable && isExpanded && (
        <>
          {/* Corner handles */}
          <div
            className="absolute -bottom-1 -right-1 size-3 cursor-nw-resize opacity-0 transition-opacity hover:opacity-100"
            onMouseDown={(e) => handleResizeMouseDown(e, "se")}
          >
            <div className="size-full rounded-full bg-gray-400" />
          </div>
          <div
            className="absolute -right-1 -top-1 size-3 cursor-ne-resize opacity-0 transition-opacity hover:opacity-100"
            onMouseDown={(e) => handleResizeMouseDown(e, "ne")}
          >
            <div className="size-full rounded-full bg-gray-400" />
          </div>
          <div
            className="absolute -bottom-1 -left-1 size-3 cursor-ne-resize opacity-0 transition-opacity hover:opacity-100"
            onMouseDown={(e) => handleResizeMouseDown(e, "sw")}
          >
            <div className="size-full rounded-full bg-gray-400" />
          </div>
          <div
            className="absolute -left-1 -top-1 size-3 cursor-nw-resize opacity-0 transition-opacity hover:opacity-100"
            onMouseDown={(e) => handleResizeMouseDown(e, "nw")}
          >
            <div className="size-full rounded-full bg-gray-400" />
          </div>

          {/* Edge handles */}
          <div
            className="absolute -right-1 top-0 h-full w-1 cursor-ew-resize opacity-0 transition-opacity hover:opacity-60"
            onMouseDown={(e) => handleResizeMouseDown(e, "e")}
          >
            <div className="size-full bg-gray-400" />
          </div>
          <div
            className="absolute -left-1 top-0 h-full w-1 cursor-ew-resize opacity-0 transition-opacity hover:opacity-60"
            onMouseDown={(e) => handleResizeMouseDown(e, "w")}
          >
            <div className="size-full bg-gray-400" />
          </div>
          <div
            className="absolute -bottom-1 left-0 h-1 w-full cursor-ns-resize opacity-0 transition-opacity hover:opacity-60"
            onMouseDown={(e) => handleResizeMouseDown(e, "s")}
          >
            <div className="size-full bg-gray-400" />
          </div>
          <div
            className="absolute -top-1 left-0 h-1 w-full cursor-ns-resize opacity-0 transition-opacity hover:opacity-60"
            onMouseDown={(e) => handleResizeMouseDown(e, "n")}
          >
            <div className="size-full bg-gray-400" />
          </div>
        </>
      )}
    </div>
  );
};

export default DebugContainer;
