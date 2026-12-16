import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";

interface DisciplineItem {
  name: string;
  percentage: number;
  amount: string;
  color: string;
}

const guildDistributionData: DisciplineItem[] = [
  {
    name: "Ceramics & Kiln",
    percentage: 42,
    amount: "$77.5k",
    color: "#5c4033",
  },
  {
    name: "Textiles & Looms",
    percentage: 28,
    amount: "$51.6k",
    color: "#7c5846",
  },
  {
    name: "Hand-carved Wood",
    percentage: 16,
    amount: "$29.5k",
    color: "#9c7a68",
  },
  {
    name: "Apothecary & Wax",
    percentage: 14,
    amount: "$25.8k",
    color: "#c4ada0",
  },
];

const GuildDistribution = () => {
  return (
    <div className="w-full min-w-0 bg-neutral/60 rounded-2xl p-4 sm:p-6 border border-black/5">
      <div className="mb-3 sm:mb-4">
        <h3 className="font-header text-lg sm:text-xl font-semibold text-darkText">
          Guild Distribution
        </h3>
        <p className="text-xs text-darkText/70 mt-1 leading-relaxed">
          Platform volume broken down by artisan craft discipline.
        </p>
      </div>

      <div className="relative h-48 sm:h-56 w-full min-w-0">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={guildDistributionData}
              dataKey="percentage"
              nameKey="name"
              cx="50%"
              cy="50%"
              innerRadius={54}
              outerRadius={76}
              paddingAngle={2}
              stroke="none"
            >
              {guildDistributionData.map((entry) => (
                <Cell key={entry.name} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip
              formatter={(_value, _name, props) => {
                const payload = props?.payload as DisciplineItem | undefined;
                if (!payload) return ["", ""];
                return [
                  `${payload.percentage}% (${payload.amount})`,
                  payload.name,
                ];
              }}
              contentStyle={{
                fontSize: "12px",
                borderRadius: "10px",
              }}
            />
          </PieChart>
        </ResponsiveContainer>

        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
          <span className="text-xl sm:text-2xl font-bold text-darkText leading-none">
            64
          </span>
          <span className="text-[10px] font-semibold tracking-wider uppercase text-darkText/60 mt-1">
            ATELIERS
          </span>
        </div>
      </div>

      <div className="mt-4 space-y-2.5 text-xs">
        {guildDistributionData.map((item) => (
          <div
            key={item.name}
            className="flex items-center justify-between gap-2 min-w-0"
          >
            <div className="flex items-center gap-2 text-darkText/80 min-w-0">
              <span
                className="h-2.5 w-2.5 rounded-full shrink-0"
                style={{ backgroundColor: item.color }}
              />
              <span className="truncate">{item.name}</span>
            </div>
            <span className="font-semibold text-darkText whitespace-nowrap shrink-0">
              {item.percentage}%{" "}
              <span className="font-normal text-darkText/50">
                ({item.amount})
              </span>
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default GuildDistribution;