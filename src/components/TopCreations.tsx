import { useState,useEffect } from "react"
import { ArrowRight } from "lucide-react";
const TopCreations=()=>{
    const[_isLoading,setIsLoading]=useState<boolean>(false);
    const [creations,setCreations]=useState<any[]>([]);
    useEffect(()=>{
        const fetchCreations= async ()=>{
            setIsLoading(true);
            const response=await fetch("https://6b1d57aa7373e3cd83ed1461.mockapi.io/creations");
            const data=await response.json();
            setCreations(data);
            setIsLoading(false);
        }
        fetchCreations();
    },[])
    return(
        <div className="flex flex-col mt-10 mx-4">
            <span className="text-xs font-semibold uppercase text-darkText/70">Atelier Inventory Watch</span>
            <div className="flex justify-between items-center">
                <span className="font-header text-2xl mt-2 font-semibold">Top Cherished Creations</span>
                <span className="text-xs font-semibold text-darkText/70 flex items-center justify-center cursor-pointer">
                Manage Full Catalog
                <ArrowRight className="h-4 w-4"/>
                </span>
            </div>

            <div className="flex gap-3 w-full mt-3">
                {creations.map((creation)=>{
                    return(
                        <div className="bg-white/70 flex flex-col rounded-xl p-4">
                            <div className="relative">
                                <span className="absolute top-2 left-3 text-primary bg-neutral rounded-xl text-xs font-semibold px-1">{creation.badge}</span>
                                <img src={creation.image} alt={creation.title} className="rounded-2xl object-cover hover:scale-110 transition duration-200"/>
                            </div>
                            <div className="flex flex-col">
                                <span className="text-xs font-semibold text-darkText/70 mt-1">{creation.categoryMeta}</span>
                                <span className="font-header text-lg">{creation.title}</span>
                                <span className="text-primary font-semibold">{creation.price}</span>
                                <div className="border-t border-black/10 m-3"></div>
                                <div className="flex justify-between">
                                    <div className="flex flex-col">
                                        <span className="text-sm font-semibold">{creation.stockStatus}</span>
                                        <span className="text-xs font-semibold text-darkText/70">{creation.craftedCount}</span>
                                    </div>
                                    <button className="text-xs font-semibold px-1 h-7 cursor-pointer bg-primary/20 rounded-3xl hover:bg-amber-900 hover:text-white transition-colors"
                                     type="button"
                                     onClick={()=>alert("ummm...not available yet :))")}
                                     >
                                        {creation.actionLabel}
                                     </button>
                                </div>
                            </div>
                        </div>
                    )
                })}
            </div>
        </div>
    )
}

export default TopCreations;