import { useState } from "react";
import AdminPageHeader from "../components/AdminPageHeader";
import SearchBar from "../components/SearchBar";
import AdminStatsCards from "../components/AdminStatsCards";
import ArtasianApps from "../components/ArtasianApps";
import CommunityGuild from "../components/CommunityGuild";

function AdminDashboard() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedGuild, setSelectedGuild] = useState("All (64)");

  return (
    <main className="flex flex-col w-full min-w-0 px-3 sm:px-6 lg:px-10 md:pl-64 pt-18 sm:pt-20 pb-8">
      <div className="flex flex-col w-full min-w-0">
        <AdminPageHeader />
        <SearchBar
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          selectedGuild={selectedGuild}
          setSelectedGuild={setSelectedGuild}
        />
        <AdminStatsCards />
        <ArtasianApps
          searchQuery={searchQuery}
          selectedGuild={selectedGuild}
        />
        <CommunityGuild />
      </div>
    </main>
  );
}

export default AdminDashboard;