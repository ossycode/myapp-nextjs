"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { DashboardChartCard } from "./dashboard-chart-card";

type BarChartCardProps = {
  title: string;
  description?: string;
  data: Array<Record<string, string | number>>;
  xKey: string;
  yKey: string;
  yLabel?: string;
  actions?: React.ReactNode;
};

export function BarChartCard({
  title,
  description,
  data,
  xKey,
  yKey,
  yLabel,
  actions,
}: BarChartCardProps) {
  return (
    <DashboardChartCard
      title={title}
      description={description}
      actions={actions}
    >
      <div className="h-80 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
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
            <Bar
              dataKey={yKey}
              fill="var(--primary)"
              radius={[8, 8, 0, 0]}
              name={yLabel ?? yKey}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </DashboardChartCard>
  );
}
