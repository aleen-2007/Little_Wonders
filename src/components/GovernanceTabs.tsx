import { useState } from "react";
const GovernanceTabs=()=>{
    const tabs=[
        {id: "overview", label: "All Overview"},
        {id:"sellers", label:"Artisan Sellers & Guilds (64)"},
        {id: "patrons", label:"Patrons & Collectors (18.4k)"},
        {id:"moderation", label:"Listing Moderation Queue"},
        {id:"orders", label:"Platform Orders"},
        {id:"payouts", label:"Commission & Batch Payouts"},
    ]
    const [active, setActive]=useState<string>("overview");
    return(
        <div className="flex gap-2 mt-8">
        {tabs.map((tab)=>{
            const activeRn= tab.id===active;
            return(
            <button 
            type="button"
            key={tab.id}
            onClick={()=>setActive(tab.id)}
            className={
                activeRn? "bg-primary text-neutral font-semibold text-xs rounded-2xl p-2":
                "bg-greish text-darkText text-xs font-semibold rounded-2xl p-2 "
            }
            >{tab.label}</button>
           
        )
    })
}
    </div>
    )
}

export default GovernanceTabs;