const statsCards = [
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

const AdminStatsCards=()=>{

    return(
        <section className="flex mt-7">
            {statsCards.map((card)=>(
                <div
                key={card.id}
                className="rounded-2xl flex flex-col"
                >
                    <div className="flex text-sm text-darkText/50">
                        {card.title}
                    </div>
                    {card.badge && (
              <span className="text-[11px] font-semibold bg-pink text-darkText px-2 py-0.5 rounded-full whitespace-nowrap">
                {card.badge}
              </span>
            )}
                </div>
            )
            )}
        </section>
    )
}
export default AdminStatsCards;
