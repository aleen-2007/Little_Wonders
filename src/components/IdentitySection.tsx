import { Brain, Plus, FilePenLine, Sparkles, CheckLine } from "lucide-react";
import { useState } from "react";

const techniques = [
  "Hand - thrown Wheel",
  "Wood - fired Kiln",
  "Pit - fired Smoked",
  "Natural Ash Glazed",
  "Slow Coil Built",
];

function IdentitySection() {
  const [length, setLength]=useState(0);
  const handleLength=(e:any)=>{
    setLength(e.target.value.trim().length);
  }
  const [selectedTechs,setSelectedTechs]=useState<string []>([]);
  const handleToggleTech=(tech)=>
    setSelectedTechs((prev)=>prev.includes(tech)? prev.filter((item)=> item !== tech) : [...prev,tech]);
  return (
    <div className="flex flex-col justify-center w-full pr-6 bg-white/50 rounded-xl p-6 relative">
      {/* div for the title & the essential info */}
      <div className="flex items-center justify-between w-full">
        <Brain className="self-center w-4 h-4 text-primary mr-1" />
        <div id="sec1" className="text-xs text-darkText/50 font-semibold scroll-mt-40">
          SECTION 01
        </div>
        <div className="ml-auto text-xs text-darkText font-semibold bg-greish py-1 px-2 rounded-full">
          Essential info
        </div>
      </div>

      <h1 className="text-2xl font-semibold font-header text-primary">
        Creation Identity &amp; Narrative
      </h1>
      <p className="text-darkText text-sm mt-3">
        Mindful patrons look for emotional resonance, the origin of source
        materials, and your artistic intent.
      </p>

      <div className="flex flex-col">
        {/* div for Creation Title */}
        <div className="flex mt-6 gap-2">
          <div>
            <label
              htmlFor="creation-title"
              className="text-darkText font-semibold text-sm"
            >
              Creation Title
            </label>
          </div>
          <div className="flex ml-auto text-darkText/50 text-xs font-semibold py-1 px-2 rounded-full">
          <span>{String(length)}/90</span>
          </div>
        </div>

        <input
          type="text"
          id="creation-title"
          placeholder="e.g., Hand-Thrown Ribbed Terracotta Pitcher"
          className="bg-primary/10 py-3 px-4 rounded-lg placeholder-darkText/60 text-darkText focus:outline-darkText/20"
           onChange={handleLength}
        />

        <label
          htmlFor="provenance-headline"
          className="text-darkText font-semibold text-sm mt-4"
        >
          Short Provenance Headline
        </label>
        <input
          type="text"
          id="provenance-headline"
          placeholder="e.g., Rustic earthenware fired with local Oaxaca clay."
          className="bg-primary/10 py-3 px-4 rounded-lg placeholder-darkText/60 text-darkText focus:outline-darkText/20"
        />

        {/* div for Atelier Guild Category & Kiln / Workshop Origin */}
        <div className="flex gap-4">
          <div className="flex flex-col w-1/2 mt-4">
            <label
              htmlFor="atelier-guild-category"
              className="text-darkText font-semibold text-sm mt-4"
            >
              Atelier Guild Category
            </label>
            <select
              id="atelier-guild-category"
              defaultValue="ceramics"
              className="bg-primary/10 py-3 px-4 rounded-lg placeholder-darkText/60 text-darkText focus:outline-darkText/20"
            >
              <option value="ceramics">Ceramics</option>
              <option value="textiles">Textiles</option>
              <option value="woodworking">Woodworking</option>
              <option value="metalworking">Metalworking</option>
              <option value="glassblowing">Glassblowing</option>
            </select>
          </div>

          <div className="flex flex-col w-1/2 mt-4">
            <label
              htmlFor="workshop-origin"
              className="text-darkText font-semibold text-sm mt-4"
            >
              Kiln / Workshop Origin
            </label>
            <input
              type="text"
              id="workshop-origin"
              defaultValue="Oakhaven Kiln House, Oaxaca Valley"
              disabled
              placeholder="e.g., Oaxaca, Mexico"
              className="bg-primary/10 py-3 px-4 rounded-lg placeholder-darkText/60 text-darkText focus:outline-darkText/20"
            />
          </div>
        </div>
      </div>

      {/* Artisanal Techniques Employed */}
      <div className="flex flex-col mt-6">
        <label className="text-darkText font-semibold text-sm">
          Artisanal Techniques Employed
        </label>
      </div>

      <div className="flex gap-2 mt-3 items-center text-primary flex-wrap">
        {techniques.map((tech) => {
          const isChecked = selectedTechs.includes(tech);

          return (
            <button
              onClick={() => handleToggleTech(tech)}
              key={tech}
              type="button"
            className={`flex items-center gap-1 text-xs font-semibold py-1 px-3 rounded-full tech-btns whitespace-nowrap cursor-pointer ${ isChecked ? "bg-primary text-white" : "bg-greish text-primary"}`}
          >
            {isChecked ? <CheckLine className="self-center w-3 h-3"/> : <Plus className="self-center w-3 h-3"/>}
            {tech}
          </button>
          )
        })}
      </div>

      {/* The Maker's Narrative */}
      <div className="flex flex-col">
        <div className="flex justify-between items-center mt-8">
          <div className="flex gap-2">
            <h5 className="text-darkText font-semibold whitespace-nowrap">
              The Maker&apos;s Narrative
            </h5>
            <FilePenLine className="self-center w-4 h-4 text-primary" />
          </div>

          <button
            type="button"
            className="text-xs font-semibold text-primary flex items-center gap-1 cursor-pointer"
          >
            <Sparkles className="self-center w-4 h-4 text-primary" />
            Suggest Poetic Tone
          </button>
        </div>

        <div>
          <textarea
            defaultValue="Formed slowly upon a traditional kick - wheel, each pitcher reflects the quiet cadence of early morning studio practice. We harvest mineral - rich red clay from the foothills of San Marcos Tlapazola, kneading it with crushed river stone for structural resilience. Fired over forty - eight hours in an open - brick wood kiln fueled by fallen oak and wild pine branches, the vessel develops a subtle gradient of scorched umber and warm ochre glaze. Safe for cooling spring water, fresh herbal infusions, or seasonal tabletop flora"
            className="mt-2 w-full h-32 p-3 border-none rounded-lg bg-primary/10 text-darkText font-body transform focus:outline-darkText/20"
          />
        </div>
        <h6 className="text-primary/70 font-body text-sm font-semibold mt-2">
          Mention firing temperatures (e.g. Cone 10 / 1280°C) and clay
          provenance.
        </h6>
      </div>
    </div>
  );
}

export default IdentitySection;