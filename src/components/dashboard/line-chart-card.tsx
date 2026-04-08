"use client";

import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { DashboardChartCard } from "./dashboard-chart-card";

type LineChartCardProps = {
  title: string;
  description?: string;
  data: Array<Record<string, string | number>>;
  xKey: string;
  yKey: string;
  yLabel?: string;
  actions?: React.ReactNode;
};

export function LineChartCard({
  title,
  description,
  data,
  xKey,
  yKey,
  yLabel,
  actions,
}: LineChartCardProps) {
  return (
    <DashboardChartCard
      title={title}
      description={description}
      actions={actions}
    >
      <div className="h-80 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <CartesianGrid stroke="var(--border)" strokeDasharray="3 3" />
            <XAxis
              dataKey={xKey}
              stroke="var(--muted-foreground)"
              tickLine={false}
              axisLine={false}
              fontSize={12}
            />
            <YAxis
              stroke="var(--muted-foreground)"
              tickLine={false}
              axisLine={false}
              fontSize={12}
              width={36}
            />
            <Tooltip
              contentStyle={{
                borderRadius: 12,
                border: "1px solid var(--border)",
                background: "var(--background)",
                color: "var(--foreground)",
              }}
            />
            <Line
              type="monotone"
              dataKey={yKey}
              stroke="var(--primary)"
              strokeWidth={2.5}
              dot={false}
              activeDot={{ r: 5 }}
              name={yLabel ?? yKey}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </DashboardChartCard>
  );
}
