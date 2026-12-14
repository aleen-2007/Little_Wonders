import { useEffect, useState } from "react";
import { Video, X } from "lucide-react";


const ArtasianApps=(
  {
  searchQuery,
  selectedGuild,
}: {
  searchQuery: string;
  selectedGuild: string;
}
)=>{
const [isLoading, setIsLoading] = useState<boolean>(false);
const [images, setImages] = useState<any[]>([]);
const [activeIds,setActiveIds]=useState<string[]>([]);

const q = searchQuery.toLowerCase().trim();
const guildWord = selectedGuild.split(" ")[0].toLowerCase();

const filteredApps = images.filter((item) => {
  const text = `${item.name ?? ""} ${item.location ?? ""} ${item.category ?? ""} ${item.description ?? ""}`.toLowerCase();
  const matchesSearch = !q || text.includes(q);
  const matchesGuild = selectedGuild === "All (64)" || text.includes(guildWord);

  return matchesSearch && matchesGuild;
});

const toggleCardBtn=(id:string)=>{
  setActiveIds((prev)=>prev.includes(id)? prev.filter((item)=>item !== id): [...prev,id]);
}

useEffect(() => {
  const fetchApps = async () => {
    setIsLoading(true);
    const response = await fetch("https://6b197f61024dcaf4a4c251f3.mockapi.io/artisanApps");
    const data = await response.json();
    setImages(data);
    setIsLoading(false);
  };
  fetchApps();
}, []);

if (isLoading) {
    return (
      <div className="lg:ml-64 p-8 min-h-[70vh] flex items-center justify-center">
        <p className="text-2xl font-bold">Loading...</p>
      </div>
    );
  }

  const handleDelete=(idToDelete:string)=>{
   setImages((prev) => prev.filter((image) => image.id !== idToDelete));
  }
    return(
         <div>
        <div className="flex justify-between items-center mt-15 scroll-mt-40" id="apps">
            <div className="flex flex-col">
                <h2 className="font-header text-darkText text-2xl font-semibold">Artisan Atelier Applications & Quality Jury</h2>
                <span className="text-sm text-primary">Review incoming small-batch workshops seeking storefront verification & certified guild seal.</span>
            </div>
            <div className="text-xs font-semibold text-primary">{filteredApps.length} Ateliers Awaiting Decision</div>
        </div>

        <div className="flex mt-3 gap-4">
            {filteredApps.map((item)=>{
              const isClicked= activeIds.includes(item.id);
                const badges=item.name==="Kanto Ceramics"?["Material Provenance", "Fair Wage Guild", "Studio Video"]:
                item.name==="Weaver's Nest"?["Indigenous Guild", "Plant Dye Purity", "Fair Return %"]:
                ["Lifetime Warranty", "Metal Toxicology Test"];
                return(
                    <div key={item.id} className="bg-greish/80 rounded-xl p-4 flex flex-col">
                       <div className="relative">
                        <span className="absolute top-2 left-1 bg-neutral rounded-full text-xs p-1 text-primary font-semibold">{item.category}</span>
                        <img src={item.image} alt={item.name} className="rounded-xl h-44 w-full object-cover"/> 
                        <span className="absolute bottom-2 right-1 bg-neutral rounded-md text-xs p-1 text-darkText">{item.submittedAgo}</span>
                       </div>

                       <div className="flex mt-3 justify-between items-center">
                        <span className="font-header text-xl font-semibold">{item.name}</span>
                        <span className="text-xs font-semibold text-darkText/60">{item.location}</span>
                       </div>

                       <div className="text-sm mt-2 text-darkText">{item.description}</div>
                       <div className="flex mt-2 gap-2">
                       {badges.map((badge)=>{
                        return(
                            <div key={badge} className="text-xs bg-neutral p-1 rounded-xl text-darkText/70">{badge}</div>
                        )
                       }
                       )}
                       </div>

                       <div className="flex gap-2 items-center mt-3">
                        <button type="button" onClick={()=>toggleCardBtn(item.id)}
                        className={isClicked?"bg-neutral min-w-0 flex-1 text-sm text-primary py-1  rounded-md hover:bg-greish transition-colors"
                          : "bg-primary min-w-0 flex-1 text-neutral text-sm py-1 rounded-md hover:bg-amber-900 transition-colors" 
                         
                        }
                          >
                            {isClicked? "Approved" : "Approve Guild"}
                          </button>
                          
                          <Video className="h-5 w-5 bg-neutral cursor-pointer rounded-md hover:bg-greish transition-colors" onClick={()=>alert("Ummm... this is not available yet :)")}/>
                          <X className="h-5 w-5 cursor-pointer bg-neutral rounded-md hover:text-red-800 transition-colors"
                          onClick={()=>handleDelete(item.id)}
                          />
                       </div>
                    </div>

                )
            })}
        </div>
        </div>
    )
}

export default ArtasianApps;
