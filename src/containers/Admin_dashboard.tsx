import AdminPageHeader from "../components/AdminPageHeader";
import SearchBar from "../components/SearchBar";
import AdminStatsCards from "../components/AdminStatsCards";
import GovernanceTabs from "../components/GovernanceTabs";
import ArtasianApps from "../components/ArtasianApps";
function AdminDashboard() {
  return (
    <main className="flex flex-col px-10 ml-64 pt-20 pb-5">
     <AdminPageHeader/>
     <SearchBar/>
     <AdminStatsCards/>
     <GovernanceTabs/>
     <ArtasianApps/>
    </main>
  );
}
export default AdminDashboard;