import AdminPageHeader from "../components/AdminPageHeader";
import SearchBar from "../components/SearchBar";
import AdminStatsCards from "../components/AdminStatsCards";
function AdminDashboard() {
  return (
    <main className="flex flex-col px-10 ml-64 pt-20 pb-5">
     <AdminPageHeader/>
     <SearchBar/>
     <AdminStatsCards/>
    </main>
  );
}
export default AdminDashboard;