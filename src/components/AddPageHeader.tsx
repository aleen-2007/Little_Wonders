const PageHeader=()=> {
  return (
    <header className="w-full min-w-0 px-4 sm:px-6 pt-3 sm:pt-4">
      <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
     
        <div className="min-w-0 flex-1 text-darkText/50 text-xs font-semibold">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-y-1 text-[11px] sm:text-xs"
          >
            <span className="truncate">Artisan Atelier</span>
            <span className="mx-1.5">&gt;</span>
            <span className="truncate">Creations Catalog</span>
            <span className="mx-1.5">&gt;</span>
            <span className="text-primary font-semibold">List New Creation</span>
          </nav>

          <h1 className="text-primary font-header text-2xl sm:text-3xl lg:text-4xl mt-2 leading-tight">
            List a New Handcrafted Creation
          </h1>

          <p className="text-darkText font-body font-normal text-xs sm:text-sm mt-2 sm:mt-3 max-w-2xl leading-relaxed">
            Document the soul, materials, and provenance of your handmade work for
            mindful patrons and bespoke collectors.
          </p>
        </div>

        <div className="flex flex-col sm:flex items-stretch sm:items-center gap-2.5 sm:gap-3 shrink-0 md:mt-4">
          <button
            type="button"
            className="w-full sm:w-auto bg-greish/75 text-darkText text-xs sm:text-sm font-semibold py-2.5 px-4 rounded-full whitespace-nowrap hover:bg-greish transition cursor-pointer"
            onClick={() => alert("Draft saved successfully!")}
          >
            Save Draft
          </button>
          <button
            type="button"
            className="w-full sm:w-auto bg-primary text-neutral text-xs sm:text-sm font-semibold py-2.5 px-4 rounded-full whitespace-nowrap transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
            onClick={() => alert("Creation Published!")}
          >
            Save &amp; Publish Creation
          </button>
        </div>
      </div>
    </header>
  );
}

export default PageHeader;