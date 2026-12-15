import SellerPageHeader from "../components/SellerPageHeader";
import SellerStatsCards from "../components/SellerStatsCards";
import RevenueBatchChart from "../components/RevenueBatchChart";
import StudioSidePanel from "../components/StudioSidePanel.tsx";
import RecentOrders from "../components/RecentOrders.tsx";
import TopCreations from "../components/TopCreations.tsx";
const SellerDashboard=()=>{
    return<>
    <div className="mt-16 ml-67 pb-5">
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
    <RecentOrders/>
    <TopCreations/>
    </div>
    </>
}

export default SellerDashboard;