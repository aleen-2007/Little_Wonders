import { useState, useEffect } from "react";
import { ArrowRight } from "lucide-react";

const TopCreations = () => {
  const [_isLoading, setIsLoading] = useState(false);
  const [creations, setCreations] = useState<any[]>([]);

  useEffect(() => {
    const fetchCreations = async () => {
      setIsLoading(true);
      const response = await fetch(
        "https://6b1d57aa7373e3cd83ed1461.mockapi.io/creations"
      );
      const data = await response.json();
      setCreations(data);
      setIsLoading(false);
    };

    fetchCreations();
  }, []);

  return (
    <section className="flex flex-col mt-8 sm:mt-10 mx-4 sm:mx-6 min-w-0">
      <span className="text-xs font-semibold uppercase text-darkText/70">
        Atelier Inventory Watch
      </span>

      <div className="flex flex-wrap justify-between items-center gap-2 mt-1.5 min-w-0">
        <h2 className="font-header text-xl sm:text-2xl font-semibold text-darkText">
          Top Cherished Creations
        </h2>

        <span className="text-xs font-semibold text-darkText/70 inline-flex items-center gap-1 cursor-pointer hover:text-darkText transition-colors shrink-0">
          <span>Manage Full Catalog</span>
          <ArrowRight className="h-4 w-4 shrink-0" />
        </span>
      </div>

      <div className="flex flex-wrap gap-4 mt-4 w-full min-w-0">
        {creations.map((creation: any) => (
          <article
            key={creation.id}
            className="bg-white/70 flex flex-col justify-between flex-1 min-w-[250px] sm:max-w-[calc(50%-0.5rem)] xl:max-w-[calc(33.333%-0.67rem)] rounded-xl p-3.5 sm:p-4 min-w-0 border border-black/5"
          >
            <div>
              <div className="relative overflow-hidden rounded-2xl">
                {creation.badge && (
                  <span className="absolute top-2.5 left-2.5 z-10 text-primary bg-neutral rounded-xl text-xs font-semibold px-2 py-0.5 shadow-2xs">
                    {creation.badge}
                  </span>
                )}
                <img
                  src={creation.image}
                  alt={creation.title}
                  className="aspect-[4/3] w-full rounded-2xl object-cover hover:scale-105 transition duration-300"
                />
              </div>

              <div className="flex flex-col mt-3 min-w-0">
                {creation.categoryMeta && (
                  <span className="text-xs font-semibold text-darkText/70 truncate">
                    {creation.categoryMeta}
                  </span>
                )}
                <h3 className="font-header text-base sm:text-lg font-semibold text-darkText mt-0.5 leading-snug line-clamp-2">
                  {creation.title}
                </h3>
                <span className="text-primary font-semibold text-sm sm:text-base mt-1">
                  {creation.price}
                </span>
              </div>
            </div>

            <div className="mt-3">
              <div className="border-t border-black/10 my-2.5" />

              <div className="flex items-center justify-between gap-2 min-w-0">
                <div className="flex flex-col min-w-0">
                  <span className="text-xs sm:text-sm font-semibold text-darkText truncate">
                    {creation.stockStatus}
                  </span>
                  {creation.craftedCount && (
                    <span className="text-[11px] sm:text-xs font-semibold text-darkText/70 truncate">
                      {creation.craftedCount}
                    </span>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => alert("ummm...not available yet :))")}
                  className="text-xs font-semibold px-3 py-1.5 cursor-pointer bg-primary/20 text-darkText rounded-3xl hover:bg-amber-900 hover:text-white transition-colors whitespace-nowrap shrink-0"
                >
                  {creation.actionLabel}
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default TopCreations;