import { Circle, Leaf} from "lucide-react";
import { useState, useEffect } from "react";
const StudioSidePanel=()=>{
    const [imgs,setImgs]=useState<any[]>([]);
    const [isLoading,setIsLoading]=useState<boolean>(false);
    useEffect(()=>{
        setIsLoading(true);
        const fetchImg= async ()=>{
            const response=await fetch("https://6b1aaf1e9db001fe3a89cf4a.mockapi.io/guildMembers",{method:"GET"});
            const data=await response.json();
            setImgs(data);
            setIsLoading(false);
        }
        fetchImg();
    },[])

    if(isLoading){
    return(
      <div className="p-8 flex items-center justify-center">
      <p className="text-2xl font-bold">Loading...</p>
      </div>
    )
  }
    return(
    <div className="flex flex-col">

        <div className="bg-white/70 p-4 rounded-xl ml-2 flex flex-col">
        <div className="flex justify-between">
            <span className="uppercase text-xs font-semibold text-darkText/60">Kiln Firing Log</span>
            <div className="flex gap-1">
            <Circle
              className="self-center fill-current text-primary font-bold w-2 h-2 mr-1 shrink-0 animate-pulse"
            />
            <span className="text-xs text-primary font-semibold">Firing #88 </span>
            </div>
        </div>

        <div className="relative">
            <img className="h-50 object-cover mt-2 w-full rounded-xl" src={imgs[4]?.avatar}/>
            <span className="absolute text-xs bg-neutral text-primary font-semibold p-1 rounded-md bottom-2 left-2">Temp: 1,180°C</span>
            <span className="absolute text-xs bg-primary text-white font-semibold p-1 rounded-md bottom-2 right-2">Cooling Cycle</span>
        </div>

        <div className="mt-3 flex flex-col"> 
            <span className="font-header text-xl">San Bartolo Kiln Batch #88</span>
            <span className="text-xs font-semibold mt-2">18 Barro Negro amphoras & 14 slipware mezcal copitas cooling slowly to prevent thermal shock. </span>
            <div className="border-t border-black/15 my-3"></div>
            <div className="flex justify-between text-xs font-semibold text-darkText/70 mb-2">
                <span>Ready for Packing:</span>
                <span>Tomorrow, 08:30 AM</span>
            </div>
        </div>
        </div>

        <div className="flex flex-col mt-3 bg-black/5 p-5 rounded-xl items-center justify-center">
            <div className="flex items-center">
                <Leaf className="h-5 w-5 mr-1"/>
                <span className="text-sm font-semibold">Sustainable Packing Replenished</span>
            </div>

             <div className="flex flex-col text-xs text-darkText/70 mt-2 font-semibold">
                    <span>Your guild-certified recycled agave pulp </span>
                    <span>cushions and wildflower seed thank-you </span>
                    <span>inserts have arrived at the studio depot. </span>
                </div>
        </div>

    </div>
    );
}

export default StudioSidePanel;