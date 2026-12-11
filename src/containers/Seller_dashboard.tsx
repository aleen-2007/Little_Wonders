import SellerPageHeader from "../components/SellerPageHeader";
import SellerStatsCards from "../components/SellerStatsCards";
import RevenueBatchChart from "../components/RevenueBatchChart";
import StudioSidePanel from "../components/StudioSidePanel.tsx";
const SellerDashboard=()=>{
    return<>
    <div className="mt-16 ml-67">
    <SellerPageHeader/>
    <SellerStatsCards/>
    <div className="flex items-stretch h-full gap-6 mt-6">
   <div className="flex-1 min-w-0">
          <RevenueBatchChart />
    </div>
    <div className="w-[35%] shrink-0">
          <StudioSidePanel />
        </div>
    </div>
    </div>
    </>
}

export default SellerDashboard;