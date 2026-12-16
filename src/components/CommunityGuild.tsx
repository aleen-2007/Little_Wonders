import {
  ScrollText,
  ShoppingBag,
  AtSign,
  Landmark,
  ShieldCheck,
  CircleCheckBig,
} from "lucide-react";
import { useState, useEffect } from "react";
import GuildDistribution from "./GuildDistributionChart";
import useToggle from "../hooks/useToggle";

interface GuildMember {
  id: string;
  name: string;
  email: string;
  location?: string;
  avatar: string;
  roleTier: string;
  volume: string | number;
  activitySummary: string;
  status: string;
  actionType: string;
}

const CommunityGuild = () => {
  const { value: clicked, toggle } = useToggle(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [members, setMembers] = useState<GuildMember[]>([]);

  const actionIcons = (icon: string) => {
    return icon === "store" ? (
      <ScrollText className="h-4 w-4 text-darkText" />
    ) : icon === "bag" ? (
      <ShoppingBag className="h-4 w-4 text-darkText" />
    ) : (
      <AtSign className="h-4 w-4 text-darkText" />
    );
  };

  useEffect(() => {
    const fetchMems = async () => {
      setIsLoading(true);
      const response = await fetch(
        "https://6b1aaf1e9db001fe3a89cf4a.mockapi.io/guildMembers"
      );
      const data: GuildMember[] = await response.json();
      setMembers(data);
      setIsLoading(false);
    };
    fetchMems();
  }, []);

  if (isLoading) {
    return (
      <div className="w-full p-6 sm:p-8 min-h-[40vh] flex items-center justify-center">
        <p className="text-lg sm:text-2xl font-bold text-darkText">Loading...</p>
      </div>
    );
  }

  return (
    <section className="w-full min-w-0 px-4 sm:px-6 mt-8 sm:mt-10">

      <div className="flex flex-col xl:flex-row items-start gap-6 w-full min-w-0">
    
        <div className="flex flex-col w-full xl:flex-1 min-w-0">
          <div>
            <h2 className="font-header text-xl sm:text-2xl font-semibold text-darkText">
              Community &amp; Guild Registry
            </h2>
            <p className="text-xs sm:text-sm text-darkText/80 mt-1 leading-relaxed">
              Real-time status of master artisans, workshop collectives, and
              premier collectors.
            </p>
          </div>

          <div className="overflow-x-auto w-full mt-4 rounded-xl border border-black/5">
            <table className="w-full text-left border-collapse">
              <thead className="text-xs text-darkText/70 bg-greish">
                <tr>
                  <th className="py-3 px-3 sm:px-4 whitespace-nowrap">
                    User &amp; Atelier
                  </th>
                  <th className="py-3 px-3 sm:px-4 whitespace-nowrap">
                    Role Tier
                  </th>
                  <th className="py-3 px-3 sm:px-4 whitespace-nowrap">
                    Platform Volume
                  </th>
                  <th className="py-3 px-3 sm:px-4 whitespace-nowrap">
                    Account Status
                  </th>
                  <th className="py-3 px-3 sm:px-4 whitespace-nowrap text-right">
                    Actions
                  </th>
                </tr>
              </thead>

              <tbody className="text-xs sm:text-sm divide-y divide-black/5">
                {members.map((mem) => (
                  <tr
                    key={mem.id}
                    className="hover:bg-black/[0.02] transition-colors"
                  >
                    <td className="py-3 px-3 sm:px-4 align-middle">
                      <div className="flex items-center gap-3 w-max max-w-64 sm:max-w-xs">
                        <img
                          src={mem.avatar}
                          alt={mem.name}
                          className="h-9 w-9 sm:h-10 sm:w-10 rounded-full object-cover shrink-0"
                        />
                        <div className="min-w-0">
                          <div className="font-semibold text-darkText truncate">
                            {mem.name}
                          </div>
                          <div className="text-[11px] sm:text-xs text-darkText/60 truncate">
                            {mem.email}
                            {mem.location ? ` • ${mem.location}` : ""}
                          </div>
                        </div>
                      </div>
                    </td>

                    <td className="py-3 px-3 sm:px-4 align-middle whitespace-nowrap text-darkText">
                      {mem.roleTier}
                    </td>

                    <td className="py-3 px-3 sm:px-4 align-middle whitespace-nowrap">
                      <div className="font-semibold text-xs text-darkText">
                        ${mem.volume}
                      </div>
                      <div className="text-[11px] sm:text-xs text-darkText/60">
                        {mem.activitySummary}
                      </div>
                    </td>

                    <td className="py-3 px-3 sm:px-4 align-middle whitespace-nowrap text-darkText">
                      {mem.status}
                    </td>

                    <td className="py-3 px-3 sm:px-4 align-middle whitespace-nowrap text-right">
                      <span className="inline-flex items-center justify-center p-1.5 rounded-md hover:bg-black/5">
                        {actionIcons(mem.actionType)}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

    
        <div className="flex flex-col sm:flex-row xl:flex-col gap-4 w-full xl:w-80 shrink-0 min-w-0">
          <div className="w-full sm:flex-1 xl:w-full min-w-0">
            <GuildDistribution />
          </div>

          <div className="flex flex-col justify-between p-4 rounded-xl bg-black/5 w-full sm:flex-1 xl:w-full min-w-0">
            <div>
              <div className="flex justify-between items-center gap-2">
                <span className="uppercase text-xs text-darkText/60 font-semibold">
                  Scheduled Payout Run
                </span>
                <Landmark className="h-5 w-5 text-darkText shrink-0" />
              </div>

              <div className="font-header text-xl sm:text-2xl font-semibold text-darkText mt-1">
                $138,400.00
              </div>

              <p className="text-xs mt-2 text-darkText leading-relaxed">
                Disbursement due on{" "}
                <strong>November 1st</strong> across 58 cleared guild bank
                accounts. Platform commission accrued: $18,420 (10% flat
                sustainable margin).
              </p>

              <div className="bg-neutral p-2.5 rounded-lg flex flex-wrap items-center justify-between gap-2 mt-3">
                <div className="flex items-center gap-2 min-w-0">
                  <ShieldCheck className="h-4 w-4 text-primary shrink-0" />
                  <span className="text-xs font-semibold text-darkText truncate">
                    Guild Escrow Cleared
                  </span>
                </div>
                <span className="text-[11px] sm:text-xs text-darkText/70 whitespace-nowrap">
                  Zero Disputes
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={toggle}
              className={`flex w-full rounded-full mt-3 py-2 px-3 items-center justify-center cursor-pointer transition-colors font-semibold ${
                clicked
                  ? "bg-neutral text-primary border border-primary/20"
                  : "bg-primary text-neutral hover:bg-primary/90"
              }`}
            >
              {clicked ? (
                <span className="text-xs">Approved</span>
              ) : (
                <span className="text-xs flex gap-1.5 items-center justify-center">
                  <CircleCheckBig className="h-4 w-4 shrink-0" />
                  <span>Approve Payout Run ($138.4k)</span>
                </span>
              )}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CommunityGuild;