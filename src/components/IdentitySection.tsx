import { useState } from "react";
import { Brain, Plus, FilePenLine, Sparkles, CheckLine } from "lucide-react";

const techniques = [
  "Hand - thrown Wheel",
  "Wood - fired Kiln",
  "Pit - fired Smoked",
  "Natural Ash Glazed",
  "Slow Coil Built",
];

function IdentitySection({ values, handleChange }: any) {
  const [selectedTechs, setSelectedTechs] = useState<string[]>([]);

  const handleToggleTech = (tech: string) => {
    setSelectedTechs((prev) =>
      prev.includes(tech)
        ? prev.filter((item) => item !== tech)
        : [...prev, tech]
    );
  };

  return (
    <div className="flex flex-col justify-center w-full bg-white/50 rounded-xl p-4 sm:p-6 relative">
      {/* div for the title & the essential info */}
      <div className="flex flex-wrap items-center justify-between gap-2 w-full">
        <div className="flex items-center gap-1.5">
          <Brain className="w-4 h-4 text-primary shrink-0" />
          <div
            id="sec1"
            className="text-xs text-darkText/50 font-semibold scroll-mt-40"
          >
            SECTION 01
          </div>
        </div>
        <div className="text-xs text-darkText font-semibold bg-greish py-1 px-2.5 rounded-full">
          Essential info
        </div>
      </div>

      <h1 className="text-xl sm:text-2xl font-semibold font-header text-primary mt-2">
        Creation Identity &amp; Narrative
      </h1>
      <p className="text-darkText text-xs sm:text-sm mt-2 sm:mt-3 leading-relaxed">
        Mindful patrons look for emotional resonance, the origin of source
        materials, and your artistic intent.
      </p>

      <div className="flex flex-col">
        {/* div for Creation Title */}
        <div className="flex items-center justify-between mt-6 gap-2">
          <label
            htmlFor="creation-title"
            className="text-darkText font-semibold text-xs sm:text-sm"
          >
            Creation Title
          </label>
          <span className="text-darkText/50 text-xs font-semibold py-0.5 px-2 rounded-full">
            {(values?.title ?? "").trim().length}/90
          </span>
        </div>

        <input
          type="text"
          id="creation-title"
          maxLength={90}
          value={values?.title ?? ""}
          onChange={(e) => handleChange("title", e.target.value)}
          placeholder="e.g., Hand-Thrown Ribbed Terracotta Pitcher"
          className="mt-1.5 w-full bg-primary/10 py-2.5 sm:py-3 px-3.5 sm:px-4 rounded-lg text-xs sm:text-sm placeholder-darkText/60 text-darkText focus:outline-none focus:ring-2 focus:ring-darkText/20"
        />

        <label
          htmlFor="provenance-headline"
          className="text-darkText font-semibold text-xs sm:text-sm mt-4"
        >
          Short Provenance Headline
        </label>
        <input
          type="text"
          id="provenance-headline"
          value={values?.provenanceHeadline ?? ""}
          onChange={(e) => handleChange("provenanceHeadline", e.target.value)}
          placeholder="e.g., Rustic earthenware fired with local Oaxaca clay."
          className="mt-1.5 w-full bg-primary/10 py-2.5 sm:py-3 px-3.5 sm:px-4 rounded-lg text-xs sm:text-sm placeholder-darkText/60 text-darkText focus:outline-none focus:ring-2 focus:ring-darkText/20"
        />

        {/* div for Atelier Guild Category & Kiln / Workshop Origin */}
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mt-4">
          <div className="flex flex-col w-full sm:w-1/2">
            <label
              htmlFor="atelier-guild-category"
              className="text-darkText font-semibold text-xs sm:text-sm"
            >
              Atelier Guild Category
            </label>
            <select
              id="atelier-guild-category"
              value={values?.category ?? "ceramics"}
              onChange={(e) => handleChange("category", e.target.value)}
              className="mt-1.5 w-full bg-primary/10 py-2.5 sm:py-3 px-3.5 sm:px-4 rounded-lg text-xs sm:text-sm text-darkText focus:outline-none focus:ring-2 focus:ring-darkText/20"
            >
              <option value="ceramics">Ceramics</option>
              <option value="textiles">Textiles</option>
              <option value="woodworking">Woodworking</option>
              <option value="metalworking">Metalworking</option>
              <option value="glassblowing">Glassblowing</option>
            </select>
          </div>

          <div className="flex flex-col w-full sm:w-1/2">
            <label
              htmlFor="workshop-origin"
              className="text-darkText font-semibold text-xs sm:text-sm"
            >
              Kiln / Workshop Origin
            </label>
            <input
              type="text"
              id="workshop-origin"
              defaultValue="Oakhaven Kiln House, Oaxaca Valley"
              disabled
              placeholder="e.g., Oaxaca, Mexico"
              className="mt-1.5 w-full bg-primary/10 py-2.5 sm:py-3 px-3.5 sm:px-4 rounded-lg text-xs sm:text-sm placeholder-darkText/60 text-darkText/70 cursor-not-allowed"
            />
          </div>
        </div>
      </div>

      {/* Artisanal Techniques Employed */}
      <div className="flex flex-col mt-6">
        <label className="text-darkText font-semibold text-xs sm:text-sm">
          Artisanal Techniques Employed
        </label>

        <div className="flex gap-2 mt-3 items-center text-primary flex-wrap">
          {techniques.map((tech) => {
            const isChecked = selectedTechs.includes(tech);

            return (
              <button
                key={tech}
                type="button"
                onClick={() => handleToggleTech(tech)}
                className={`flex items-center gap-1.5 text-xs font-semibold py-1.5 px-3 rounded-full transition-colors whitespace-nowrap cursor-pointer ${
                  isChecked
                    ? "bg-primary text-white"
                    : "bg-greish text-primary hover:bg-primary/15"
                }`}
              >
                {isChecked ? (
                  <CheckLine className="w-3.5 h-3.5 shrink-0" />
                ) : (
                  <Plus className="w-3.5 h-3.5 shrink-0" />
                )}
                <span>{tech}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* The Maker's Narrative */}
      <div className="flex flex-col mt-8">
        <div className="flex flex-wrap justify-between items-center gap-2">
          <div className="flex items-center gap-2">
            <h5 className="text-darkText font-semibold text-sm sm:text-base">
              The Maker&apos;s Narrative
            </h5>
            <FilePenLine className="w-4 h-4 text-primary shrink-0" />
          </div>

          <button
            type="button"
            className="text-xs font-semibold text-primary flex items-center gap-1 cursor-pointer hover:opacity-80"
          >
            <Sparkles className="w-4 h-4 text-primary shrink-0" />
            <span>Suggest Poetic Tone</span>
          </button>
        </div>

        <textarea
          value={values?.narrative ?? ""}
          onChange={(e) => handleChange("narrative", e.target.value)}
          className="mt-2 w-full h-32 p-3 rounded-lg bg-primary/10 text-xs sm:text-sm text-darkText font-body focus:outline-none focus:ring-2 focus:ring-darkText/20"
        />

        <h6 className="text-primary/70 font-body text-xs sm:text-sm font-semibold mt-2 leading-relaxed">
          Mention firing temperatures (e.g. Cone 10 / 1280°C) and clay
          provenance.
        </h6>
      </div>
    </div>
  );
}

export default IdentitySection;