import { useEffect, useState } from "react";
import { Van, TrendingUp, Dot, Star } from "lucide-react";
const SellerStatsCards = () => {
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [cards, setCards] = useState<any[]>([]);
  useEffect(() => {
    const fetchCards = async () => {
      setIsLoading(true);
      const response = await fetch(
        "https://6b1c1b4e11ecea21e8b7ecd0.mockapi.io/Stats",
      );
      const data = await response.json();
      setCards(data);
      setIsLoading(false);
    };
    fetchCards();
  }, []);

  if (isLoading) {
    return (
      <div className="lg:ml-64 p-8 min-h-[70vh] flex items-center justify-center">
        <p className="text-2xl font-bold">Loading...</p>
      </div>
    );
  }

  const handleIcons = (icon: string) => {
    return icon === "van" ? (
      <Van className="h-4 w-4" />
    ) : icon === "trending-up" ? (
      <TrendingUp className="h-4 w-4" />
    ) : icon === "dot" ? (
      <Dot />
    ) : (
      <Star className="h-4 w-4" />
    );
  };
  return (
    <>
      <div className="flex m-3">
        {cards.map((card) => {
          return (
            <div key={card.id} className="flex w-full justify-around mr-5">
              <div className="flex flex-col w-full bg-white/70 p-4 rounded-xl">
                <div className="flex items-center">
                  <div className="flex justify-between w-full">
                    <div className="text-xs flex-1 uppercase font-semibold text-darkText/70">
                      {card.title}
                    </div>
                    <div className="bg-primary/10 rounded-full">
                      {handleIcons(card.icon)}
                    </div>
                  </div>
                </div>

                <div className="font-header mt-2 text-2xl font-semibold">
                  {card.price}
                </div>

                <div className="text-xs font-semibold text-darkText/70 mt-4">
                  {card.description}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
};

export default SellerStatsCards;
