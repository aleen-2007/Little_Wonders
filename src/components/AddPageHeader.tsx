function PageHeader() {
  return (
    <div className="flex justify-between items-start w-full">
      {/* div for the text content on the left */}
      <div className="text-darkText/50 text-xs font-semibold pt-0 px-5">
        <div className="flex">
          <h6>Artisan Atelier &gt; Creations Catalog &gt;&nbsp;</h6>
          <span className="text-primary">List New Creation</span>
        </div>
        <h1 className="text-primary font-header text-4xl mt-2">
          List a New Handcrafted Creation
        </h1>
        <div className="text-darkText font-body font-normal text-sm mt-3">
          Document the soul, materials, and provenance of your handmade work for
          mindful patrons and bespoke collectors.
        </div>
      </div>

      {/* div for the action buttons on the right */}
      <div className="flex gap-4 items-center justify-end w-full">
        <button
          type="button"
          className="mt-5 bg-greish/75 text-darkText text-sm font-semibold py-2 px-4 rounded-full whitespace-nowrap hover:bg-greish/100 transition cursor-pointer"
          onClick={()=>alert("Draft saved successfully!")}
        >
          Save Draft
        </button>
        <button
          type="button"
          className="mt-5 bg-primary text-neutral text-sm font-semibold py-2 px-4 rounded-full whitespace-nowrap transition-all duration-200 hover:-translate-y-1 cursor-pointer"
          onClick={()=>alert("Creation Published!")}
        >
          Save & Publish Creation
        </button>
      </div>
    </div>
  );
}

export default PageHeader;
