import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";

interface DisciplineItem {
  name: string;
  percentage: number;
  amount: string;
  color: string;
}

const guildDistributionData: DisciplineItem[] = [
  { name: "Ceramics & Kiln", percentage: 42, amount: "$77.5k", color: "#5c4033" },
  { name: "Textiles & Looms", percentage: 28, amount: "$51.6k", color: "#7c5846" },
  { name: "Hand-carved Wood", percentage: 16, amount: "$29.5k", color: "#9c7a68" },
  { name: "Apothecary & Wax", percentage: 14, amount: "$25.8k", color: "#c4ada0" },
];

const GuildDistribution = () => {
  return (
    <div className="bg-neutral/60 rounded-2xl p-6 border border-black/5 ">
      <div className="mb-4">
        <h3 className="font-header text-xl font-semibold text-darkText">
          Guild Distribution
        </h3>
        <p className="text-xs text-darkText/70">
          Platform volume broken down by artisan craft discipline.
        </p>
      </div>

      <div className="relative h-56 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={guildDistributionData}
              dataKey="percentage"
              nameKey="name"
              cx="50%"
              cy="50%"
              innerRadius={62}
              outerRadius={86}
              paddingAngle={2}
              stroke="none"
            >
              {guildDistributionData.map((entry) => (
                <Cell key={entry.name} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip
              formatter={(_value, _name, props) => [
                `${props.payload.percentage}% (${props.payload.amount})`,
                props.payload.name,
              ]}
            />
          </PieChart>
        </ResponsiveContainer>

        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-2xl font-bold text-darkText leading-none">
            64
          </span>
          <span className="text-[10px] font-semibold tracking-wider uppercase text-darkText/60 mt-1">
            ATELIERS
          </span>
        </div>
      </div>

      <div className="mt-4 space-y-2.5 text-xs">
        {guildDistributionData.map((item) => (
          <div key={item.name} className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-darkText/80">
              <span
                className="h-2.5 w-2.5 rounded-full shrink-0"
                style={{ backgroundColor: item.color }}
              />
              <span>{item.name}</span>
            </div>
            <span className="font-semibold text-darkText">
              {item.percentage}%{" "}
              <span className="font-normal text-darkText/50">({item.amount})</span>
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default GuildDistribution;
