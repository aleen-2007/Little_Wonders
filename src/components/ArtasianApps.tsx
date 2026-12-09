import { useEffect, useState } from "react";

const ArtasianApps=()=>{
const [isLoading, setIsLoading] = useState<boolean>(false);
const [images, setImages] = useState<any[]>([]);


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
    return(
         <div>
        <div className="flex justify-between items-center mt-15">
            <div className="flex flex-col">
                <h2 className="font-header text-darkText text-2xl font-semibold">Artisan Atelier Applications & Quality Jury</h2>
                <span className="text-sm text-primary">Review incoming small-batch workshops seeking storefront verification & certified guild seal.</span>
            </div>
            <div className="text-xs font-semibold text-primary">{images.length} Ateliers Awaiting Decision</div>
        </div>

        <div className="flex mt-3 gap-4">
            {images.map((item)=>{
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

                       <div className="flex">
                        
                       </div>
                    </div>

                )
            })}
        </div>
        </div>
    )
}

export default ArtasianApps;
