"use client";

import type { IAffiliateHistory } from "@/features/affiliates/types";
import { CoinDisplayer } from "@/components/coin-displayer";
import { getAffiliateHistory } from "@/features/affiliates/domain";
import Users from "@/icons/users.svg";
import { useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

function getDateRange(period: "all" | "month" | "week") {
  const end = new Date();
  const offsets = { week: 7, month: 30 } as const;
  const start =
    period === "all"
      ? new Date(2020, 0, 1)
      : new Date(end.getTime() - offsets[period] * 86_400_000);

  return {
    start: start.toISOString().slice(0, 10),
    end: end.toISOString().slice(0, 10),
  };
}

function mapHistoryToChart(
  history: IAffiliateHistory[],
  period: "all" | "month" | "week",
): {
  label: string;
  earned: number;
  wagered: number;
  timestamp: number;
}[] {
  if (period === "week" || period === "month") {
    const years = new Set(history.map((e) => e.date.slice(0, 4)));
    const multiYear = years.size > 1;

    return history.map((entry) => {
      const date = new Date(entry.date);
      return {
        label: date.toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
          ...(multiYear ? { year: "numeric" } : {}),
        }),
        earned: entry.earned,
        wagered: entry.wagered,
        timestamp: date.getTime(),
      };
    });
  }

  const grouped = new Map<
    string,
    { earned: number; wagered: number; timestamp: number }
  >();

  for (const entry of history) {
    const date = new Date(entry.date);
    const key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
    const existing = grouped.get(key);
    if (existing) {
      existing.earned += entry.earned;
      existing.wagered += entry.wagered;
    } else {
      grouped.set(key, {
        earned: entry.earned,
        wagered: entry.wagered,
        timestamp: new Date(date.getFullYear(), date.getMonth(), 1).getTime(),
      });
    }
  }

  return Array.from(grouped.entries())
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([, { earned, wagered, timestamp }]) => {
      const date = new Date(timestamp);
      return {
        label: date.toLocaleDateString("en-US", {
          month: "short",
          year: "numeric",
        }),
        earned: Math.round(earned * 100) / 100,
        wagered: Math.round(wagered * 100) / 100,
        timestamp,
      };
    });
}

function CustomTooltip({
  active,
  payload,
}: {
  active?: boolean;
  payload?: Array<{ payload: { earned: number; wagered: number } }>;
  label?: string;
}) {
  if (!active || !payload?.length) return null;
  const { earned, wagered } = payload[0].payload;

  return (
    <div
      className="flex flex-col gap-1.5 rounded-lg px-3 py-2 shadow-lg text-xs"
      style={{
        background: "rgba(255, 255, 255, 0.1)",
        backdropFilter: "blur(8px)",
      }}
    >
      <div className="flex items-center gap-2">
        <span className="text-light-4">Earned</span>
        <CoinDisplayer amount={earned} size="sm" />
      </div>
      <div className="flex items-center gap-2">
        <span className="text-light-4">Wagered</span>
        <CoinDisplayer amount={wagered} size="sm" />
      </div>
    </div>
  );
}

function CustomYAxisTick({
  x,
  y,
  payload,
}: {
  x?: number;
  y?: number;
  payload?: { value: number };
}) {
  return (
    <g transform={`translate(${x},${y})`}>
      <foreignObject x={-60} y={-10} width={55} height={20}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "flex-end",
            gap: "4px",
            height: "100%",
          }}
        >
          <CoinDisplayer amount={payload?.value || 0} size="sm" />
        </div>
      </foreignObject>
    </g>
  );
}

type Metric = "earned" | "wagered";

export default function ReferralHistoryChart({
  period,
}: {
  period: "all" | "month" | "week";
}) {
  const [metric, setMetric] = useState<Metric>("earned");
  const { start, end } = useMemo(() => getDateRange(period), [period]);
  const { data: historyResponse, isLoading } = useQuery({
    queryKey: ["GET_AFFILIATE_HISTORY", start, end],
    queryFn: () => getAffiliateHistory(start, end),
  });
  const history = historyResponse?.data;
  const chartData = mapHistoryToChart(history || [], period);

  if (!isLoading && chartData.length === 0) {
    return (
      <div className="flex items-center justify-center h-full min-h-[280px]">
        <div className="flex flex-col items-center gap-4">
          <Users className="size-3.5 text-light-4" />
          <span className="text-xs font-semibold text-light-4">
            No referral activity yet
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full flex flex-col gap-3">
      <div className="flex items-center self-end bg-white/5 rounded-lg p-0.5">
        {(["earned", "wagered"] as Metric[]).map((m) => (
          <button
            key={m}
            onClick={() => setMetric(m)}
            className={`px-3 py-1 rounded-md text-xs font-semibold capitalize transition-colors ${
              metric === m
                ? "bg-white/10 text-white"
                : "text-light-4 hover:text-white"
            }`}
          >
            {m}
          </button>
        ))}
      </div>

      <ResponsiveContainer width="100%" aspect={10 / 9}>
        <AreaChart
          data={chartData}
          margin={{ top: 10, right: 10, left: 10, bottom: 0 }}
        >
          <defs>
            <linearGradient id="greenGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#00FF6A" stopOpacity={0.25} />
              <stop offset="100%" stopColor="#00FF6A" stopOpacity={0} />
            </linearGradient>
          </defs>
          <XAxis
            dataKey="label"
            axisLine={false}
            tickLine={false}
            tick={{ fill: "#929EB7", fontSize: 11, fontWeight: 400 }}
            dy={10}
          />
          <YAxis
            axisLine={false}
            tickLine={false}
            tick={<CustomYAxisTick />}
            tickCount={6}
            width={60}
          />
          <CartesianGrid
            horizontal={true}
            vertical={false}
            stroke="rgba(255, 255, 255, 0.1)"
            strokeWidth={0.5}
          />
          <Tooltip content={<CustomTooltip />} cursor={false} />
          <Area
            type="monotone"
            dataKey={metric}
            stroke="#00FF6A"
            strokeWidth={2}
            fill="url(#greenGradient)"
            dot={false}
            activeDot={(props: any) => {
              const { cx, cy } = props;
              return (
                <g>
                  <circle
                    cx={cx}
                    cy={cy}
                    r={15}
                    fill="rgba(255, 255, 255, 0.1)"
                  />
                  <circle cx={cx} cy={cy} r={5} fill="#fff" />
                </g>
              );
            }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
