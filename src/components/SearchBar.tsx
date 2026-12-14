import { Search } from "lucide-react"
const guildFilters = [
  "All (64)",
  "Kyoto Stone",
  "Oaxaca Weavers",
  "Sheffield Foundry",
];
const SearchBar=({
  searchQuery,
  setSearchQuery,
  selectedGuild,
  setSelectedGuild,
}: {
  searchQuery: string;
  setSearchQuery: (value: string) => void;
  selectedGuild: string;
  setSelectedGuild: (value: string) => void;
})=>{
    return(
    <div className="flex  bg-greish/50 mt-7 p-2 rounded-lg">
        <div className="flex items-center bg-neutral/50 rounded-lg p-2 border-2 border-primary/10 flex-1 focus-within:border-primary/80 transition-colors">
            <Search className="w-4 h-4 text-darkText mr-2 font-semibold"/>
        <input
        type="text"
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        placeholder="Search patrons, makers, listings, SKU, or order ID..."
        className="w-full outline-none"
        />
        </div>

        <div className="flex gap-2 justify-between items-center ml-2 text-xs text-darkText/50 font-semibold whitespace-nowrap">
            <span>FILTER GUILD: </span>
            {guildFilters.map((guild)=>{
                const isActive= guild===selectedGuild;

                return(
                    <button
                    key={guild}
                    type="button"
                    onClick={()=>setSelectedGuild(guild)}
                    className={
                        isActive? "px-3 py-1 rounded-full text-xs font-semibold bg-primary text-neutral transition cursor-pointer"
                        :"px-3 py-1 rounded-full text-xs font-semibold bg-greish/70 text-darkText hover:bg-greish transition cursor-pointer"
                    }
                    >
                        {guild}
                    </button>
                )
            })}
        </div>
        
    </div>
    )
}
export default SearchBar;
