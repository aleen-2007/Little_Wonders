import { Sprout, TreePine } from "lucide-react";

interface StatCardItem {
  id: string;
  title: string;
  value: string;
  badge: string;
  footerLeft: string;
  footerRight: string;
}

const statsCards: StatCardItem[] = [
  {
    id: "gmv",
    title: "GROSS MARKETPLACE VALUE",
    value: "$184,520.00",
    badge: "+24.2% YoY",
    footerLeft: "Monthly Target ($210k)",
    footerRight: "87.8%",
  },
  {
    id: "ateliers",
    title: "ARTISAN ATELIERS",
    value: "64 Studios",
    badge: "",
    footerLeft: "• 3 Pending Jury",
    footerRight: "14 Global Guilds",
  },
  {
    id: "patrons",
    title: "MINDFUL PATRONS",
    value: "18,450",
    badge: "",
    footerLeft: "78% Repeat Collectors",
    footerRight: "1,420 Circle Tier",
  },
  {
    id: "orders",
    title: "PLATFORM ORDERS",
    value: "2,840 Dispatched",
    badge: "",
    footerLeft: "99.4% Zero-Breakage Rate",
    footerRight: "12 In Transit",
  },
];

const AdminStatsCards = () => {
  const handleMonthlyTarget = (footer: StatCardItem) => {
    if (footer.id === "gmv") {
      return (
        <div className="w-full bg-neutral h-1.5 rounded-full mt-2 min-w-0">
          <div className="h-full w-[87.8%] rounded-full bg-primary" />
        </div>
      );
    }
    return null;
  };

  return (
    <section className="flex flex-col w-full min-w-0 px-4 sm:px-6">
   
      <div className="flex flex-wrap gap-4 sm:gap-5 mt-6 w-full min-w-0">
        {statsCards.map((item) => (
          <div
            key={item.id}
            className="flex flex-col justify-between bg-greish/70 rounded-2xl p-4 sm:p-5 text-xs font-semibold font-body flex-1 min-w-[230px]"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 text-darkText/50 min-w-0">
              <span className="tracking-wide truncate">{item.title}</span>
              {item.badge && (
                <span className="rounded-full bg-pink px-2.5 py-0.5 text-[11px] text-darkText whitespace-nowrap shrink-0">
                  {item.badge}
                </span>
              )}
            </div>

            <div className="font-header text-xl sm:text-2xl text-darkText my-3 truncate">
              {item.value}
            </div>

            <div className="flex flex-col justify-between min-w-0">
              <div className="flex items-center justify-between gap-2 text-[11px] sm:text-xs min-w-0">
                <span className="truncate">{item.footerLeft}</span>
                <span className="shrink-0 font-bold">{item.footerRight}</span>
              </div>
              {handleMonthlyTarget(item)}
            </div>
          </div>
        ))}
      </div>


      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mt-4 bg-greish rounded-xl w-full p-4 sm:p-5 gap-3 sm:gap-4 min-w-0">
        <div className="flex items-start sm:items-center gap-3 min-w-0">
          <Sprout className="bg-pink rounded-full p-1.5 w-7 h-7 text-primary shrink-0 mt-0.5 sm:mt-0" />
          <p className="text-xs sm:text-sm leading-relaxed text-darkText min-w-0">
            <span className="font-semibold text-primary">
              Verified Circular Footprint:{" "}
            </span>
            <span className="text-xs">
              4.2 Metric Tons Plastic Avoided through FSC-Certified Honeycomb
              Wraps &amp; Waxed Cord.
            </span>
          </p>
        </div>

        <div className="flex items-center gap-2 text-darkText shrink-0 lg:justify-end">
          <TreePine className="h-4 w-4 sm:h-5 sm:w-5 text-primary shrink-0" />
          <span className="text-xs font-semibold">
            100% Carbon-Neutral Shipping Offsets Cleared
          </span>
        </div>
      </div>
    </section>
  );
};

export default AdminStatsCards;