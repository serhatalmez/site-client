"use client";

import type { IAffiliateHistory } from "@/features/affiliates/types";
import { CoinDisplayer } from "@/components/coin-displayer";
import { getAffiliateHistory } from "@/features/affiliates/domain";
import Users from "@/icons/users.svg";
import { useMemo } from "react";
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
  const start = period === "all"
    ? new Date(2020, 0, 1)
    : new Date(end.getTime() - offsets[period] * 86_400_000);

  return {
    start: start.toISOString().slice(0, 10),
    end: end.toISOString().slice(0, 10),
  };
}

function mapHistoryToChart(
  history: IAffiliateHistory[],
  period: "all" | "month" | "week"
): {
  label: string;
  value: number;
  timestamp: number;
}[] {
  const dateOpts: Intl.DateTimeFormatOptions = period === "week"
    ? { month: "short", day: "numeric" }
    : { month: "short", year: "2-digit" };

  return history.map((entry) => {
    const date = new Date(entry.date);
    return {
      label: date.toLocaleDateString("en-US", dateOpts),
      value: entry.earned,
      timestamp: date.getTime(),
    };
  });
}

function CustomTooltip({
  active,
  payload,
}: {
  active?: boolean;
  payload?: Array<{ value: number }>;
  label?: string;
}) {
  if (!active || !payload?.length) return null;

  return (
    <div className="flex items-center rounded-lg px-3 py-1.5 shadow-lg" style={{ background: 'rgba(255, 255, 255, 0.1)', backdropFilter: 'blur(8px)' }}>
      <CoinDisplayer amount={payload[0].value} size="sm" />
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


export default function ReferralHistoryChart({
  period,
}: {
  period: "all" | "month" | "week";
}) {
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
    <div className="w-full">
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
          <Tooltip
            content={<CustomTooltip />}
            cursor={false}
          />
          <Area
            type="monotone"
            dataKey="value"
            stroke="#00FF6A"
            strokeWidth={2}
            fill="url(#greenGradient)"
            dot={false}
            activeDot={(props: any) => {
              const { cx, cy } = props;
              return (
                <g>
                  <circle cx={cx} cy={cy} r={15} fill="rgba(255, 255, 255, 0.1)" />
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
