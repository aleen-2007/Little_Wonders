import { BadgeCheck, Eye, Download, Plus} from "lucide-react"
import { useState } from "react"
import { useNavigate } from "react-router-dom";
const SellerPageHeader=()=>{
    const navigate = useNavigate();
    const [isActive,setIsActive]=useState<string>("moon");
    return<>
    <div className="flex flex-col justify-center">
        <div className="flex gap-3 ml-4 mt-5">
            <span className="flex items-center text-darkText/70 bg-pink px-2 rounded-xl">
                <BadgeCheck className="h-4 w-4 mr-1"/> 
                <span className="text-xs font-semibold">Guild Member #14 • Oaxaca</span>
            </span>
            <div className="bg-greish px-2 rounded-xl text-darkText/70 text-xs font-semibold">Verified Master Potter </div>
            <span className="text-darkText/70 text-xs font-semibold">• Wood-fired Kiln No. 3 Active </span>
        </div>


        <div className="ml-4 mt-5 font-header text-4xl">Welcome back,</div>

        <div className="flex items-center gap-3 mr-2">

        <div className="text-sm text-darkText/80 ml-4 mt-2 font-semibold flex-1">Your Oaxaca atelier dispatched 14 parcels this week. Kiln cycle #88 settles tomorrow morning at 08:30 AM. </div>
        <div className="flex gap-4 bg-greish/60 py-1 px-2 rounded-full text-xs font-semibold whitespace-break-spaces">
                <button 
                id="moon"
                onClick={()=>setIsActive("moon")}
                className={`flex flex-col px-6 py-1 rounded-full transition-all duration-200 
                    ${isActive==="moon"?" bg-neutral"
                        :"bg-greish hover:bg-neutral/50"
                    }`}
                 >
                    <span>Moon</span>
                    <span>Cycle</span>
                    <span>(30d)</span>
                </button>
                <button
                id="year"
                 onClick={()=>setIsActive("year")}
                className={`flex flex-col cursor-pointer px-4 mt-1 pt-1 rounded-full transition-all duration-200 ${
                isActive==="year"
                ? "bg-neutral"
                : "bg-greish hover:bg-neutral/50"
                 }`}
                >
                    <span className="mt-1">Year-</span>
                    <span>to-Date</span>
                </button>
        </div>

        <button 
        onClick={() => navigate("/shop")}
        className="flex gap-1 bg-greish px-2 py-2 rounded-full h-8 items-center cursor-pointer hover:bg-black/10 transition-colors">
            <Eye className="h-4 w-4"/>
            <span className="text-xs font-semibold">Public Atelier</span>
        </button>

        <button
        onClick={() =>
        alert("Ledger Summary: 142 parcels dispatched • Live ledger sync coming soon.")}
        className="flex bg-greish px-2 py-2 rounded-full items-center cursor-pointer hover:bg-black/10 transition-colors">
            <Download className="h-4 w-4 mr-1"/>
            <span className="text-xs font-semibold">Ledger</span>
        </button>

        <div className="flex bg-primary px-2 py-2 rounded-full cursor-pointer hover:bg-amber-900 transition-colors"
        onClick={() => navigate("/add-product")}
        >
        <Plus className="h-4 w-4 mr-1 text-neutral"/>
        <span className="text-xs font-semibold text-neutral">New Creation</span>
        </div>

        </div>

        <div className="w-full border-t border-black/8 my-6"></div>

    </div>
    </>
}
export default SellerPageHeader
