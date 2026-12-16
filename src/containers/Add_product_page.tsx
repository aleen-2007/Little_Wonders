// import PageHeader from "../components/AddPageHeader";
// import StepsBar from "../components/StepsBar";
// import IdentitySection from "../components/IdentitySection";
// import MediaSection from "../components/MediaSection";
// import SpecsAndPricingSection from "../components/SpecsAndPricingSection";
// import RightSidebarPreview from "../components/RightSidebarPreview";
// import useFormFields from "../hooks/useFormFields";


// function AddProductPage() {
//   const{values,handleChange,reset}=useFormFields({
//     title:"",
//     provenanceHeadline: "",
//     category: "ceramics",
//     narrative:
//       "Formed slowly upon a traditional kick - wheel, each pitcher reflects the quiet cadence of early morning studio practice. We harvest mineral - rich red clay from the foothills of San Marcos Tlapazola, kneading it with crushed river stone for structural resilience. Fired over forty - eight hours in an open - brick wood kiln fueled by fallen oak and wild pine branches, the vessel develops a subtle gradient of scorched umber and warm ochre glaze. Safe for cooling spring water, fresh herbal infusions, or seasonal tabletop flora",
//       height: "23.5",
//     diameter: "14.0",
//     weight: "840",
//     price: "95.00",
//     sku: "CRT-OAX-902",
//     productionModel: "In-Stock (Dispatches 48h)",
//   })
//   return (
//     <main className="px-10 ml-64 pt-20 pb-5">
//       <PageHeader />
//       <StepsBar />
//       {/* div for the content of the page */}
//       <div className="flex gap-6 mt-4 w-full items-start">
//         {/* left column */}
//         <div className="w-3/5 min-w-0 flex flex-col">
//           <IdentitySection values={values} handleChange={handleChange}/>
//           <MediaSection />
//           <SpecsAndPricingSection values={values}
//             handleChange={handleChange}
//             onDiscard={reset} />
//         </div>

//         {/* right column */}
//         <RightSidebarPreview />
//       </div>
//     </main>
//   );
// }

// export default AddProductPage;

import PageHeader from "../components/AddPageHeader";
import StepsBar from "../components/StepsBar";
import IdentitySection from "../components/IdentitySection";
import MediaSection from "../components/MediaSection";
import SpecsAndPricingSection from "../components/SpecsAndPricingSection";
import RightSidebarPreview from "../components/RightSidebarPreview";
import useFormFields from "../hooks/useFormFields";

function AddProductPage() {
  const { values, handleChange, reset } = useFormFields({
    title: "",
    provenanceHeadline: "",
    category: "ceramics",
    narrative:
      "Formed slowly upon a traditional kick - wheel, each pitcher reflects the quiet cadence of early morning studio practice. We harvest mineral - rich red clay from the foothills of San Marcos Tlapazola, kneading it with crushed river stone for structural resilience. Fired over forty - eight hours in an open - brick wood kiln fueled by fallen oak and wild pine branches, the vessel develops a subtle gradient of scorched umber and warm ochre glaze. Safe for cooling spring water, fresh herbal infusions, or seasonal tabletop flora",
    height: "23.5",
    diameter: "14.0",
    weight: "840",
    price: "95.00",
    sku: "CRT-OAX-902",
    productionModel: "In-Stock (Dispatches 48h)",
  });

  return (
    <main className="w-full min-w-0 px-3 sm:px-6 lg:px-10 md:pl-64 pt-18 sm:pt-20 pb-8">
      <div className="w-full min-w-0">
        <PageHeader />
        <StepsBar />

   
        <div className="flex flex-col xl:flex-row gap-5 sm:gap-6 mt-4 w-full min-w-0 items-start">
      
          <div className="w-full xl:w-3/5 min-w-0 flex flex-col">
            <IdentitySection values={values} handleChange={handleChange} />
            <MediaSection />
            <SpecsAndPricingSection
              values={values}
              handleChange={handleChange}
              onDiscard={reset}
            />
          </div>

          <RightSidebarPreview />
        </div>
      </div>
    </main>
  );
}

export default AddProductPage;