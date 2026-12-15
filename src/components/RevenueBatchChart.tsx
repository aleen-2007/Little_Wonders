import {
  ResponsiveContainer,
  ComposedChart,
  Bar,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

interface BatchPoint {
  month: string;
  revenue: number;
  piecesFired: number;
}

const data: BatchPoint[] = [
  { month: "May", revenue: 6200, piecesFired: 5400 },
  { month: "Jun", revenue: 7400, piecesFired: 6500 },
  { month: "Jul", revenue: 8600, piecesFired: 7200 },
  { month: "Aug", revenue: 11800, piecesFired: 8800 },
  { month: "Sep", revenue: 12200, piecesFired: 9100 },
  { month: "Oct (Now)", revenue: 14800, piecesFired: 10600 },
];

const RevenueBatchChart = () => {
  return (
    <div className="rounded-2xl bg-white border border-black/10 p-6">
      <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
        <div>
          <p className="text-[11px] font-semibold tracking-wider uppercase text-black/50">
            Kiln Cadence &amp; Inflows
          </p>
          <h2 className="text-2xl font-serif text-black mt-1">
            Studio Revenue vs. Batch Output
          </h2>
        </div>

        <div className="flex items-center gap-4 text-xs text-black/70">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#9a4a2a]" />
            Revenue ($)
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#d6c7b8]" />
            Pieces Fired
          </span>
        </div>
      </div>

      <div className="h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart
            data={data}
            margin={{ top: 12, right: 12, left: -12, bottom: 0 }}
          >
            <CartesianGrid
              vertical={false}
              strokeDasharray="3 3"
              stroke="rgba(0,0,0,0.08)"
            />

            <XAxis
              dataKey="month"
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#6b625b", fontSize: 12 }}
            />

            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#6b625b", fontSize: 11 }}
              tickFormatter={(value: number) =>
                value === 0 ? "$0" : `$${Math.round(value / 1000)}k`
              }
            />

            <Tooltip
              formatter={(value, name) => {
                const rawValue = Array.isArray(value) ? value[0] : value;
                const numericValue =
                  typeof rawValue === "number"
                    ? rawValue
                    : Number(rawValue ?? 0);
                const seriesName = String(name ?? "");

                const formattedValue =
                  seriesName === "piecesFired"
                    ? `${numericValue.toLocaleString()} pieces`
                    : `$${numericValue.toLocaleString()}`;

                const formattedLabel =
                  seriesName === "piecesFired"
                    ? "Pieces Fired"
                    : "Revenue ($)";

                return [formattedValue, formattedLabel];
              }}
              contentStyle={{
                backgroundColor: "#2f241d",
                border: "none",
                borderRadius: "8px",
                color: "#fff",
                fontSize: "12px",
              }}
              itemStyle={{ color: "#fff" }}
              labelStyle={{ color: "#e5d9ce", marginBottom: "4px" }}
            />

            <Bar
              dataKey="piecesFired"
              fill="#d6c7b8"
              radius={[4, 4, 0, 0]}
              barSize={26}
            />

            <Line
              type="monotone"
              dataKey="revenue"
              stroke="#9a4a2a"
              strokeWidth={2}
              strokeDasharray="4 4"
              dot={{ r: 3, fill: "#9a4a2a", strokeWidth: 0 }}
              activeDot={{ r: 5, fill: "#9a4a2a" }}
            />
          </ComposedChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-5 pt-4 border-t border-black/10 flex flex-wrap items-center justify-between gap-3 text-xs text-black/65">
        <span className="font-medium text-black/80">Batch Share:</span>
        <div className="flex flex-wrap items-center gap-4">
          <span>Oaxacan Black Clay 64%</span>
          <span>Stoneware Amphora 22%</span>
          <span>Botanical Sets 14%</span>
        </div>
      </div>
    </div>
  );
};

export default RevenueBatchChart;