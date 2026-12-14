import{useEffect, useState} from "react";
import {
  Eye,
  Circle,
  Hammer,
  Heart,
  Star,
  ArrowUpRight,
  Award,
  Sun,
  Flower2,
  Archive,
  Wallet,
  ChevronRight,
} from "lucide-react";

function RightSidebarPreview() {
  const [isloading,setIsLoding]=useState<boolean>(false);
  const [isFavorite, setIsFavorite] = useState<boolean>(false);
  const [imageUrl,setImageUrl]=useState<string>("");
  const [isClicked, setIsClicked]=useState<boolean>(false);
  useEffect(()=>{
    const fetchImage= async ()=>{
      setIsLoding(true);
      const response=await fetch("https://6b1072afc997849d0c51cb87.mockapi.io/products",{method:"GET"});
      const data=await response.json();
      setImageUrl(data[0]?.image);
      setIsLoding(false);
    }
    fetchImage();
  },[])

  if(isloading){
    return(
      <div className="p-8 flex items-center justify-center">
      <p className="text-2xl font-bold">Loading...</p>
      </div>
    )
  }
  return (
    <div className="w-2/5 min-w-0 flex flex-col gap-5 sticky top-20">
      {/* Live Patron Preview Card */}
      <div className="flex flex-col justify-center w-full bg-white/50 rounded-xl shadow-md p-6">
        <div className="flex justify-between items-center">
          <div className="flex items-center">
            <Eye className="self-center w-4 h-4 mr-2 shrink-0" />
            <div className="text-xs font-semibold">LIVE PATRON PREVIEW</div>
          </div>

          <div className="text-xs flex items-center">
            <Circle
              className="self-center fill-current text-primary font-bold w-2 h-2 mr-1 shrink-0 animate-pulse"
            />
            Dynamic Card
          </div>
        </div>

        {/* Clay jug pic */}
        <div className="group mt-3 rounded-xl overflow-hidden transition-shadow duration-500 hover:shadow-md">
          <div className="relative flex justify-between overflow-hidden">
            <img
              src={imageUrl}
              alt="clay jug"
              className="rounded-t-xl object-cover w-full transition-transform duration-500 group-hover:scale-110"
            />
            <span className="text-xs text-darkText font-semibold bg-neutral py-0.5 px-2 rounded-full flex items-center absolute top-3 left-2">
              <Hammer className="self-center w-3 h-3 mr-1 shrink-0" />
              Hand-thrown
            </span>

            <button
              type="button"
              aria-label="Favorite"
              className="absolute bg-neutral rounded-full top-3 right-2 w-7 h-7 flex items-center justify-center cursor-pointer"
              onClick={() => setIsFavorite((prev) => !prev)}
            >
              <Heart className={`w-4 h-4 font-semibold shrink-0 transition-colors ${
             isFavorite
             ? "fill-red-600 text-red-600"
             : "text-darkText hover:text-red-700"
    }`}
               />
            </button>
          </div>

          {/* Box under the jug pic */}
          <div className="bg-greish/70 rounded-b-xl p-3 transition duration-500 group-hover:shadow-md">
            <div className="flex justify-between mt-2">
              <div className="text-xs">Sofia Ramos • Oaxaca, MX</div>

              <div className="flex items-center">
                <Star className="self-center w-2.5 h-2.5 mr-1 fill-current shrink-0" />
                <span className="text-xs font-semibold">5.0</span>
                <span className="text-xs font-semibold ml-1 text-primary/60">
                  (New)
                </span>
              </div>
            </div>

            <div className="mt-2 text-darkText text-2xl font-semibold font-header">
              Hand-Thrown Ribbed Terracotta Pitcher
            </div>

            <div className="mt-2 mb-3 text-sm">
              Rustic earthenware fired with high-mineral Oaxaca red clay and
              wild pine needle smoke.
            </div>
            <hr className="border-primary/10" />

            <div className="mt-2 flex items-center">
              <span className="font-header text-3xl">$95.00</span>
              <div className="ml-auto text-xs text-darkText font-semibold bg-neutral py-1 px-2 rounded-full">
                Kiln Batch • 12 left
              </div>
            </div>

            <div className="text-xs mt-1 text-primary/70">
              Includes Fair-Trade Tax
            </div>
          </div>
        </div>

        {/* Link */}
        <div id="view-text" className="flex items-center mt-3 m-auto">
          <div id="view" className="text-xs font-semibold cursor-pointer">
            View full patron detail page simulation
          </div>
          <ArrowUpRight className="self-center w-3 h-3 ml-2 shrink-0" />
        </div>
      </div>

      {/* Artisan Guild Standards */}
      <div className="bg-greish/70 flex flex-col relative rounded-xl pb-4">
        <span className="text-xl flex items-center font-header m-4 text-darkText/80 font-semibold">
          <Award className="self-center w-4 h-4 mr-2 shrink-0" />
          Artisan Guild Standards
        </span>

        <span className="flex mx-4">
          <Sun className="self-start text-darkText/80 mr-1.5 mt-1 w-4 h-4 shrink-0" />
          <div>
            <span className="text-sm font-semibold text-darkText/80">
              Natural Daylight:{" "}
            </span>
            <span className="text-sm text-darkText/80">
              Avoid harsh overhead studio flashes. North-facing morning light
              captures tactile clay grain best.
            </span>
          </div>
        </span>

        <span className="flex mx-4 mt-2">
          <Flower2 className="self-start text-darkText/80 mr-1.5 mt-1 w-4 h-4 shrink-0" />
          <div>
            <span className="text-sm font-semibold text-darkText/80">
              Describe the Provenance:{" "}
            </span>
            <span className="text-sm text-darkText/80">
              Collectors invest in the maker&apos;s story. Share where the
              minerals, glazes, and inspiration were gathered.
            </span>
          </div>
        </span>

        <span className="flex mx-4 mt-2">
          <Archive className="self-start text-darkText/80 mr-1.5 mt-1 w-4 h-4 shrink-0" />
          <div>
            <span className="text-sm font-semibold text-darkText/80">
              Plastic-Free Commitment:{" "}
            </span>
            <span className="text-sm text-darkText/80">
              All Craftique shipments must use shredded kraft paper, corrugated
              cardboard, or natural cotton binds.
            </span>
          </div>
        </span>

        <div className="flex justify-center">
          <div className="flex justify-between items-center gap-2 m-4 bg-greish rounded-lg w-[85%] p-3">
            <div className="flex flex-col">
              <span className="text-xs text-darkText font-semibold">
                Need studio packaging tape?
              </span>
              <span className="text-xs text-darkText/60">
                Request free branded biodegradable gummed tape.
              </span>
            </div>

            <button
              type="button"
              onClick={()=>setIsClicked(!isClicked)}
              className="bg-neutral text-darkText text-xs font-semibold rounded-full px-3 py-1.5 shadow-sm hover:bg-greish/80 transition whitespace-nowrap cursor-pointer"
            >
              {isClicked?<span>requested!</span>:<span>Claim Supplies</span>}
            </button>
          </div>
        </div>
      </div>

      {/* Payout Card */}
      <div className="flex items-center justify-between bg-greish/50 p-3 rounded-xl overflow-hidden">
        <span className="flex items-center justify-center bg-greish rounded-full m-2 w-8 h-8 shrink-0">
          <Wallet className="text-darkText/80 w-4 h-4 shrink-0" />
        </span>

        <div className="flex flex-col">
          <span className="text-darkText text-xs font-semibold whitespace-nowrap">
            Bi-Weekly Atelier Dispatch Payout
          </span>
          <span className="text-xs mt-1 whitespace-nowrap">
            Next deposit: Friday, Nov 14 ($1,420.00)
          </span>
        </div>

        <ChevronRight className="text-darkText/70 w-4 h-4 shrink-0" />
      </div>
    </div>
  );
}

export default RightSidebarPreview;
