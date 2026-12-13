import { SlidersHorizontal, ListSortDescending, ScrollText, ShoppingBag, AtSign, Landmark,ShieldCheck, CircleCheckBig } from "lucide-react";
import { useState, useEffect } from "react";
import GuildDistribution from "./GuildDistributionChart";
import useToggle from "../hooks/useToggle";

const CommunityGuild=()=>{
  const { value: clicked, toggle } = useToggle(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [members,setMembers]=useState<any[]>([]);
  const actionIcons=(icon:string)=>{
    return icon=="store"? <ScrollText className="h-4 w-4"/>: icon == "bag"? <ShoppingBag className="h-4 w-4"/> :<AtSign className="h-4 w-4"/>
  }

  useEffect(() => {

  const fetchMems = async () => {
    setIsLoading(true);
    const response = await fetch("https://6b1aaf1e9db001fe3a89cf4a.mockapi.io/guildMembers");
    const data = await response.json();
    setMembers(data);
    setIsLoading(false);
  };
  fetchMems();
}, []);

isLoading&&(
 <div className="lg:ml-64 p-8 min-h-[70vh] flex items-center justify-center">
    <p className="text-2xl font-bold">Loading...</p>
 </div>)

    return(
        <div className="flex flex-col">
        <div className="flex justify-between">

        <div className="flex flex-col mt-6">
            <div className="font-header text-2xl font-semibold">
                Community & Guild Registry
            </div>

            <div className="flex justify-between shrink-0 gap-2">
                <span className="text-sm text-darkText/80">Real-time status of master artisans, workshop collectives, and premier collectors.</span>
                <div className="flex gap-2 flex-1">
                    <button className="flex gap-2 items-center cursor-pointer bg-greish px-2 py-1 rounded-full hover:bg-gray-700/20 transition-colors">
                        <SlidersHorizontal className="h-4 w-4"/>
                        <span className="text-xs font-semibold">Filter</span>
                        </button>

                     <button className="flex gap-2 items-center cursor-pointer bg-greish px-2 py-1 rounded-full hover:bg-gray-700/20 transition-colors">
                        <ListSortDescending className="h-4 w-4"/>
                        <span className="text-xs font-semibold">Sort: Volume</span>
                        </button>
                </div>
                 </div>
                 

        <div className="overflow-x-auto w-full mt-4 rounded-xl">
            <table className="w-full text-left border-collapse">
            <thead className="text-xs text-darkText/70 bg-greish">
      <tr>
        <th className="py-3 px-4 whitespace-nowrap">User &amp; Atelier</th>
        <th className="py-3 px-4 whitespace-nowrap">Role Tier</th>
        <th className="py-3 px-4 whitespace-nowrap">Platform Volume</th>
        <th className="py-3 px-4 whitespace-nowrap">Account Status</th>
        <th className="py-3 px-4 whitespace-nowrap text-right">Actions</th>
      </tr>
    </thead>

    <tbody className="text-sm">
      {members.map((mem) => (
        <tr key={mem.id} className="hover:bg-black/2">
          <td className="py-3 px-4 align-middle">
            <div className="flex items-center gap-3 w-max">
             <img
                  src={mem.avatar}
                  alt={mem.name}
                  className="h-10 w-10 rounded-full object-cover shrink-0"
                />
            
              <div>
                <div className="font-semibold text-darkText">{mem.name}</div>
                <div className="text-xs text-darkText/60">
                  {mem.email}
                  {mem.location ? ` • ${mem.location}` : ""}
                </div>
              </div>
            </div>
          </td>

          <td className="py-3 px-4 align-middle whitespace-nowrap">{mem.roleTier}</td>

          <td className="py-3 px-4 align-middle whitespace-nowrap">
            <div className="font-semibold text-xs">
              ${mem.volume}
            </div>
            <div className="text-xs text-darkText/60">{mem.activitySummary}</div>
          </td>

          <td className="py-3 px-4 align-middle whitespace-nowrap">{mem.status}</td>

          <td className="py-3 px-4 align-middle whitespace-nowrap text-right">
            <span>{actionIcons(mem.actionType)}</span></td>
        </tr>
      ))}
    </tbody>
  </table>
</div>

        </div>

        <div className="flex flex-col">
        <div className="w-full mt-6 ml-4 lg:w-80 shrink-0">
        <GuildDistribution />
      </div>

      <div className="flex flex-col mt-4 p-3 rounded-xl bg-black/5">
        <div className="flex justify-between items-center">
            <div className="uppercase text-xs text-darkText/60 font-semibold">Scheduled Payout Run</div>
            <Landmark className="h-5 w-5"/>
        </div>

        <span className="font-header text-2xl font-semibold">$138,400.00</span>

        <div className="text-xs mt-2">
            Disbursement due on<strong> November 1st</strong> across 58 cleared guild bank accounts. Platform commission accrued: $18,420 (10% flat sustainable margin). 
        </div>

        <div className="bg-neutral p-2 rounded-lg flex items-center justify-between mt-3">

            <div className="flex gap-2">
            <ShieldCheck className="h-4 w-4"/>
            <span className="text-xs font-semibold">heart Guild Escrow Cleared</span>
            </div>
            <span className="text-xs text-darkText/70">Zero Disputes</span>
        </div>

         <button
         onClick={toggle}
          className={`flex rounded-full mt-2 items-center justify-center cursor-pointer
          ${clicked?"bg-neutral text-primary":"bg-primary text-neutral"}
          `}>
                {clicked?
                <span className="text-xs py-1">Approved</span>:<span className="text-xs flex gap-1.5 items-center justify-center py-1"><CircleCheckBig className="h-4 w-4"/>Approve Payout Run ($138.4k)</span>}
            </button>
      </div>

      </div>
      
      
        </div>
        
        </div>
        
    )
}

export default CommunityGuild;

