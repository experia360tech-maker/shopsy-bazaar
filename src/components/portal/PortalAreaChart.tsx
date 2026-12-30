import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

export function PortalAreaChart({
  data,
  xKey = "date",
  gradientId,
  flatFill = false,
  formatValue,
}: {
  data: Array<Record<string, string | number>>;
  xKey?: string;
  gradientId: string;
  flatFill?: boolean;
  formatValue: (value: unknown) => string;
}) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <AreaChart data={data}>
        {!flatFill && (
          <defs>
            <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity={0.28} />
              <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity={0} />
            </linearGradient>
          </defs>
        )}
        <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
        <XAxis dataKey={xKey} />
        <YAxis />
        <Tooltip formatter={(value) => formatValue(value)} />
        <Area
          type="monotone"
          dataKey="value"
          stroke="hsl(var(--primary))"
          fill={flatFill ? "hsl(var(--primary) / 0.12)" : `url(#${gradientId})`}
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}
