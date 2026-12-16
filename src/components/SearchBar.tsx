import { Search } from "lucide-react";

const guildFilters = [
  "All (64)",
  "Kyoto Stone",
  "Oaxaca Weavers",
  "Sheffield Foundry",
];

const SearchBar = ({
  searchQuery,
  setSearchQuery,
  selectedGuild,
  setSelectedGuild,
}: any) => {
  return (
    <section className="w-full min-w-0 px-4 sm:px-6 mt-6">
      <div className="flex flex-col lg:flex-row lg:items-center gap-3 bg-greish/50 p-3 rounded-xl w-full min-w-0">
       
        <div className="flex items-center bg-neutral/70 rounded-lg px-3 py-2 border-2 border-primary/10 w-full lg:flex-1 min-w-0 focus-within:border-primary/80 transition-colors">
          <Search className="w-4 h-4 text-darkText mr-2 shrink-0" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search patrons, makers, listings, SKU, or order ID..."
            className="w-full min-w-0 bg-transparent text-xs sm:text-sm text-darkText placeholder:text-darkText/50 outline-none"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs text-darkText/60 font-semibold shrink-0">
          <span className="whitespace-nowrap mr-0.5">FILTER GUILD:</span>

          {guildFilters.map((guild) => {
            const isActive = guild === selectedGuild;

            return (
              <button
                key={guild}
                type="button"
                onClick={() => setSelectedGuild(guild)}
                className={
                  isActive
                    ? "px-3 py-1.5 rounded-full text-xs font-semibold bg-primary text-neutral transition whitespace-nowrap cursor-pointer"
                    : "px-3 py-1.5 rounded-full text-xs font-semibold bg-greish/70 text-darkText hover:bg-greish transition whitespace-nowrap cursor-pointer"
                }
              >
                {guild}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default SearchBar;