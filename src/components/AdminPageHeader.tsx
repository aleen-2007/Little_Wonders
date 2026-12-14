import{Leaf,Download, ShieldCheck} from "lucide-react";
const adminPageHeader=()=>{
  const handleGoToSection = (sectionId: string) => {
  const element = document.getElementById(sectionId);
  if (element) {
    element.scrollIntoView({ behavior: "smooth", block: "start" });
  }
};
    return(

        <div className="flex items-start w-full mt-5">
            {/* div for the text content on the left  */}
        <div className="text-darkText/70 text-xs font-semibold pt-0 px-5">
        <div className="flex">
            <div className="bg-pink px-2 rounded-full">PLATFORM GOVERNANCE</div>
            <span className="mx-1 text-darkText/30">/</span>
            <span className="text-darkText">• Live Network Telemetry </span>
        </div>
        <h1 className="text-darkText font-header font-normal w-[75%] text-4xl mt-2">Platform Stewardship & Guild Governance </h1>
        <div className="text-darkText font-body font-normal w-[85%] text-sm mt-3 ">Ecosystem overview: 64 Active Artisan Ateliers, 14,200 Mindful Patrons, 100% Plastic-Free Verified.</div> 
      </div>
         {/* div for the text content on the left */}

         <div className="flex flex-col mt-20 mr-20">

            <button className="flex bg-primary/90 rounded-full p-2 items-center cursor-pointer transition duration-200 hover:bg-primary" onClick={()=>handleGoToSection("apps")}>
            <ShieldCheck className="w-4 h-4 text-white mr-2 font-semibold"/>
              <span className="text-xs text-white font-semibold mr-2">Review Atelier Applications</span>
              <span className="bg-pink text-xs text-darkText font-semibold rounded-full p-1">3 pending</span>
            </button>

            <div className="flex"> 
                <button
                 className="bg-greish/80 flex rounded-full text-xs p-2 mt-2 font-semibold text-darkText cursor-pointer transition duration-200 hover:bg-greish"
                 onClick={() => alert("Monthly Impact Report: 4.2 Tons Plastic Avoided & 100% Carbon-Neutral Shipping!")}
                 >
                <Leaf className="w-4 h-4 text-darkText mr-2 font-semibold"/>
                    Monthly Impact Report
                </button>
                <button
                onClick={() => alert("Monthly Impact Report: 4.2 Tons Plastic Avoided & 100% Carbon-Neutral Shipping!")}
                className="bg-greish/80 cursor-pointer flex rounded-full text-xs p-2 mt-2 font-semibold ml-2 text-darkText transition duration-200 hover:bg-greish">
                <Download className="w-4 h-4 text-darkText font-semibold"/>
                </button>
            </div>
         </div>

        </div>
  
    )
}
export default adminPageHeader 
