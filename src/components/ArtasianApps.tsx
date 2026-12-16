import { useEffect, useState } from "react";
import { Video, X } from "lucide-react";

interface ArtisanAppItem {
  id: string;
  name: string;
  location: string;
  category: string;
  description: string;
  image: string;
  submittedAgo: string;
}

interface ArtasianAppsProps {
  searchQuery: string;
  selectedGuild: string;
}

const ArtasianApps = ({ searchQuery, selectedGuild }: ArtasianAppsProps) => {
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [images, setImages] = useState<ArtisanAppItem[]>([]);
  const [activeIds, setActiveIds] = useState<string[]>([]);

  const q = searchQuery.toLowerCase().trim();
  const guildWord = selectedGuild.split(" ")[0].toLowerCase();

  const filteredApps = images.filter((item) => {
    const text = `${item.name ?? ""} ${item.location ?? ""} ${
      item.category ?? ""
    } ${item.description ?? ""}`.toLowerCase();
    const matchesSearch = !q || text.includes(q);
    const matchesGuild =
      selectedGuild === "All (64)" || text.includes(guildWord);

    return matchesSearch && matchesGuild;
  });

  const toggleCardBtn = (id: string) => {
    setActiveIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  useEffect(() => {
  const fetchApps = async () => {
    setIsLoading(true);
    const response = await fetch("https://6b197f61024dcaf4a4c251f3.mockapi.io/artisanApps");
    const data = await response.json();
    setImages(data);
    setIsLoading(false);
  };
  fetchApps();
}, []);


  if (isLoading) {
    return (
      <div className="w-full p-6 sm:p-8 min-h-[40vh] flex items-center justify-center">
        <p className="text-lg sm:text-2xl font-bold text-darkText">Loading...</p>
      </div>
    );
  }

  const handleDelete = (idToDelete: string) => {
    setImages((prev) => prev.filter((image) => image.id !== idToDelete));
  };

  return (
    <section className="w-full min-w-0 px-4 sm:px-6 mt-8 sm:mt-12">
    
      <div
        className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between scroll-mt-32"
        id="apps"
      >
        <div className="flex flex-col min-w-0">
          <h2 className="font-header text-darkText text-xl sm:text-2xl font-semibold leading-snug">
            Artisan Atelier Applications &amp; Quality Jury
          </h2>
          <span className="text-xs sm:text-sm text-primary mt-1 leading-relaxed">
            Review incoming small-batch workshops seeking storefront verification
            &amp; certified guild seal.
          </span>
        </div>

        <div className="text-xs font-semibold text-primary shrink-0 sm:text-right">
          {filteredApps.length} Ateliers Awaiting Decision
        </div>
      </div>


      {filteredApps.length === 0 ? (
        <div className="mt-6 bg-greish/60 rounded-xl p-8 flex items-center justify-center text-center">
          <p className="text-sm font-semibold text-darkText/70">
            No matching atelier applications found.
          </p>
        </div>
      ) : (
        <div className="flex flex-wrap gap-4 sm:gap-5 mt-4 w-full min-w-0">
          {filteredApps.map((item) => {
            const isClicked = activeIds.includes(item.id);
            const badges =
              item.name === "Kanto Ceramics"
                ? ["Material Provenance", "Fair Wage Guild", "Studio Video"]
                : item.name === "Weaver's Nest"
                ? ["Indigenous Guild", "Plant Dye Purity", "Fair Return %"]
                : ["Lifetime Warranty", "Metal Toxicology Test"];

            return (
              <div
                key={item.id}
                className="bg-greish/80 rounded-xl p-4 flex flex-col justify-between flex-1 min-w-[270px] sm:min-w-[300px] min-w-0"
              >
                <div className="min-w-0">
                  <div className="relative min-w-0">
                    <span className="absolute top-2 left-2 bg-neutral rounded-full text-[11px] sm:text-xs px-2.5 py-0.5 text-primary font-semibold">
                      {item.category}
                    </span>
                    <img
                      src={item.image}
                      alt={item.name}
                      className="rounded-xl h-44 sm:h-48 w-full object-cover"
                    />
                    <span className="absolute bottom-2 right-2 bg-neutral rounded-md text-[11px] sm:text-xs px-2 py-0.5 text-darkText">
                      {item.submittedAgo}
                    </span>
                  </div>

                  <div className="flex mt-3 justify-between items-start gap-2 min-w-0">
                    <span className="font-header text-lg sm:text-xl font-semibold text-darkText leading-tight min-w-0">
                      {item.name}
                    </span>
                    <span className="text-xs font-semibold text-darkText/60 shrink-0 mt-0.5">
                      {item.location}
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm mt-2 text-darkText leading-relaxed">
                    {item.description}
                  </p>

                  <div className="flex flex-wrap mt-3 gap-1.5">
                    {badges.map((badge) => (
                      <span
                        key={badge}
                        className="text-[11px] sm:text-xs bg-neutral px-2 py-1 rounded-xl text-darkText/70"
                      >
                        {badge}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex gap-2 items-center mt-4 pt-2 min-w-0">
                  <button
                    type="button"
                    onClick={() => toggleCardBtn(item.id)}
                    className={
                      isClicked
                        ? "bg-neutral min-w-0 flex-1 text-xs sm:text-sm text-primary font-semibold py-2 px-3 rounded-md hover:bg-greish transition-colors cursor-pointer"
                        : "bg-primary min-w-0 flex-1 text-neutral text-xs sm:text-sm font-semibold py-2 px-3 rounded-md hover:bg-amber-900 transition-colors cursor-pointer"
                    }
                  >
                    {isClicked ? "Approved" : "Approve Guild"}
                  </button>

                  <button
                    type="button"
                    aria-label="Preview studio video"
                    onClick={() =>
                      alert("Ummm... this is not available yet :)")
                    }
                    className="p-2 bg-neutral cursor-pointer rounded-md hover:bg-greish transition-colors shrink-0"
                  >
                    <Video className="h-4 w-4 text-darkText" />
                  </button>

                  <button
                    type="button"
                    aria-label="Reject application"
                    onClick={() => handleDelete(item.id)}
                    className="p-2 cursor-pointer bg-neutral rounded-md hover:text-red-800 transition-colors shrink-0"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
};

export default ArtasianApps;