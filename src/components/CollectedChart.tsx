"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  LabelList,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { money } from "@/lib/data";

export type MonthTotal = { month: string; label: string; total: number; count: number };

function ChartTooltip({
  active,
  payload,
}: {
  active?: boolean;
  payload?: { payload: MonthTotal }[];
}) {
  if (!active || !payload?.length) return null;
  const d = payload[0].payload;
  return (
    <div className="bg-card border border-line rounded-lg shadow-md px-3 py-2 text-sm">
      <p className="font-semibold">{d.label}</p>
      <p>
        {money.format(d.total)} from {d.count}{" "}
        {d.count === 1 ? "invoice" : "invoices"}
      </p>
    </div>
  );
}

/** Single-series column chart: money collected per month. */
export function CollectedChart({ data }: { data: MonthTotal[] }) {
  const last = data.length - 1;
  return (
    <div className="h-64">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 24, right: 8, left: 0, bottom: 0 }}>
          <CartesianGrid vertical={false} stroke="#e6e9ef" />
          <XAxis
            dataKey="month"
            tickLine={false}
            axisLine={{ stroke: "#c9cfda" }}
            tick={{ fill: "#55607a", fontSize: 13 }}
          />
          <YAxis
            tickLine={false}
            axisLine={false}
            width={52}
            tickCount={5}
            tick={{ fill: "#55607a", fontSize: 13 }}
            tickFormatter={(v: number) =>
              v >= 1000 ? `$${+(v / 1000).toFixed(1)}K` : `$${v}`
            }
          />
          <Tooltip
            content={<ChartTooltip />}
            cursor={{ fill: "#2d4bb3", fillOpacity: 0.06 }}
          />
          <Bar
            dataKey="total"
            fill="#2d4bb3"
            radius={[4, 4, 0, 0]}
            maxBarSize={24}
            isAnimationActive={false}
          >
            <LabelList
              dataKey="total"
              position="top"
              content={(props) => {
                const { x, y, width, index, value } = props as {
                  x: number;
                  y: number;
                  width: number;
                  index: number;
                  value: number;
                };
                if (index !== last) return null;
                return (
                  <text
                    x={x + width / 2}
                    y={y - 8}
                    textAnchor="middle"
                    fill="#16213e"
                    fontSize={13}
                    fontWeight={600}
                  >
                    {money.format(value)}
                  </text>
                );
              }}
            />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
