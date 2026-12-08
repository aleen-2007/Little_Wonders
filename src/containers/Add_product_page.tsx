import PageHeader from "../components/AddPageHeader";
import StepsBar from "../components/StepsBar";
import IdentitySection from "../components/IdentitySection";
import MediaSection from "../components/MediaSection";
import SpecsAndPricingSection from "../components/SpecsAndPricingSection";
import RightSidebarPreview from "../components/RightSidebarPreview";
import Header from "../components/Header";
import SideBar from "../components/SideBar";

function AddProductPage() {
  return (
    <main className="px-10 ml-64 pt-20 pb-5">
      <PageHeader />
      <StepsBar />
      {/* div for the content of the page */}
      <div className="flex gap-6 mt-4 w-full items-start">
        {/* left column */}
        <div className="w-3/5 min-w-0 flex flex-col">
          <IdentitySection />
          <MediaSection />
          <SpecsAndPricingSection />
        </div>

        {/* right column */}
        <RightSidebarPreview />
      </div>
    </main>
  );
}

export default AddProductPage;