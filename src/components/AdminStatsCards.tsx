import { useState } from "react";
import { Sprout, TreePine } from "lucide-react";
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
  const handleMonthlyTarget=(footer:any)=>{
    if(footer.footerLeft === "Monthly Target ($210k)")
      return(
    <div className="w-full bg-neutral h-1.5 rounded-full mt-2 min-w-0">
    <div className="h-full w-[92%] rounded-full bg-primary" /></div>
    )
  }
    return(
        <section className="flex flex-col">
          <div className="flex mt-7 gap-5 w-full">
          {statsCards.map((item)=>
          <div className="flex flex-col bg-greish/70 rounded-2xl p-4 text-xs font-semibold font-body flex-1 justify-between" key={item.id}>
            <div className="flex items-center text-darkText/50">
              {item.title}
              {item.badge&&(
                <div className="rounded-full bg-pink p-2 ml-2">{item.badge}</div>
              )}
            </div>
             <div className="font-header text-2xl">{item.value}</div>
             <div className="flex flex-col justify-between mt-2">
              <div className="flex justify-between">
              <span>{item.footerLeft}</span>
              <span>{item.footerRight}</span>
              </div>
              {handleMonthlyTarget(item)}
             </div>
          </div>
          )}
          </div>
          
          <div className="flex justify-between items-center mt-4 bg-greish rounded-xl w-full p-5 gap-4 flex-1">
            <div className="flex text-sm">
              <Sprout className="bg-pink rounded-full p-1 w-6 h-6 text-primary mr-1"/>
              <div className="ml-2">
            <span className="font-semibold text-primary text-center">Verified Circular Footprint:</span>
            <span className="text-xs"> 4.2 Metric Tons Plastic Avoided through FSC-Certified Honeycomb Wraps & Waxed Cord. </span>
              </div>
            </div>
            <div className="flex justify-center items-center">
              <TreePine className="h-5 w-5"/>
              <span className="text-xs font-semibold">100% Carbon-Neutral Shipping Offsets Cleared</span>
              </div>
          </div>
        </section>
        
    )
}
export default AdminStatsCards;
