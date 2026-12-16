import { Leaf, Download, ShieldCheck } from "lucide-react";

const AdminPageHeader = () => {
  const handleGoToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <header className="w-full min-w-0 px-4 sm:px-6 pt-4 sm:pt-5">
      <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
  
        <div className="min-w-0 flex-1 text-darkText/70 text-xs font-semibold">
          <div className="flex flex-wrap items-center gap-y-1.5 text-[11px] sm:text-xs">
            <span className="bg-pink px-2.5 py-0.5 rounded-full text-darkText whitespace-nowrap">
              PLATFORM GOVERNANCE
            </span>
            <span className="mx-1.5 text-darkText/30">/</span>
            <span className="text-darkText whitespace-nowrap">
              • Live Network Telemetry
            </span>
          </div>

          <h1 className="text-darkText font-header font-normal text-2xl sm:text-3xl lg:text-4xl mt-2.5 max-w-2xl leading-tight">
            Platform Stewardship &amp; Guild Governance
          </h1>

          <p className="text-darkText font-body font-normal text-xs sm:text-sm mt-2.5 sm:mt-3 max-w-2xl leading-relaxed">
            Ecosystem overview: 64 Active Artisan Ateliers, 14,200 Mindful Patrons, 100% Plastic-Free Verified.
          </p>
        </div>

        <div className="flex flex-col items-stretch sm:items-start lg:items-end gap-2.5 shrink-0">
          <button
            type="button"
            className="flex items-center justify-between sm:justify-center gap-2 bg-primary/90 rounded-full px-3.5 py-2 cursor-pointer transition duration-200 hover:bg-primary"
            onClick={() => handleGoToSection("apps")}
          >
            <span className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-white shrink-0" />
              <span className="text-xs text-white font-semibold whitespace-nowrap">
                Review Atelier Applications
              </span>
            </span>
            <span className="bg-pink text-[11px] text-darkText font-semibold rounded-full px-2 py-0.5 whitespace-nowrap">
              3 pending
            </span>
          </button>

          <div className="flex items-center gap-2 w-full sm:w-auto">
            <button
              type="button"
              className="flex-1 sm:flex-initial bg-greish/80 flex items-center justify-center gap-2 rounded-full text-xs px-3.5 py-2 font-semibold text-darkText cursor-pointer transition duration-200 hover:bg-greish whitespace-nowrap"
              onClick={() =>
                alert(
                  "Monthly Impact Report: 4.2 Tons Plastic Avoided & 100% Carbon-Neutral Shipping!"
                )
              }
            >
              <Leaf className="w-4 h-4 text-darkText shrink-0" />
              <span>Monthly Impact Report</span>
            </button>

            <button
              type="button"
              aria-label="Download Monthly Impact Report"
              onClick={() =>
                alert(
                  "Monthly Impact Report: 4.2 Tons Plastic Avoided & 100% Carbon-Neutral Shipping!"
                )
              }
              className="bg-greish/80 cursor-pointer flex items-center justify-center rounded-full text-xs p-2 font-semibold text-darkText transition duration-200 hover:bg-greish shrink-0"
            >
              <Download className="w-4 h-4 text-darkText" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default AdminPageHeader;