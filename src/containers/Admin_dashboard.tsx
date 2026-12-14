import AdminPageHeader from "../components/AdminPageHeader";
import SearchBar from "../components/SearchBar";
import AdminStatsCards from "../components/AdminStatsCards";
import ArtasianApps from "../components/ArtasianApps";
import CommunityGuild from "../components/CommunityGuild";
import { useState } from "react";
function AdminDashboard() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedGuild, setSelectedGuild] = useState("All (64)");
  return (
    <main className="flex flex-col px-10 ml-64 pt-20 pb-5">
      <AdminPageHeader />
      <SearchBar
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        selectedGuild={selectedGuild}
        setSelectedGuild={setSelectedGuild}
      />
      <AdminStatsCards />
      <ArtasianApps searchQuery={searchQuery} selectedGuild={selectedGuild} />
      <CommunityGuild />
    </main>
  );
}
export default AdminDashboard;
