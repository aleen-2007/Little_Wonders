import React from "react";
const steps = [
  { num: 1, label: "Identity & Narrative", sectionId: "sec1" },
  { num: 2, label: "Media & Studio Imagery", sectionId: "sec2" },
  { num: 3, label: "Specifications & Materials", sectionId: "sec3" },
  { num: 4, label: "Pricing & Batch Inventory", sectionId: "sec4" },
];


function StepsBar() {

  const handleGoToSection = (sectionId: string) => {
  const element = document.getElementById(sectionId);
  if (element) {
    element.scrollIntoView({ behavior: "smooth", block: "start" });
  }
};
  const [activeStep, setActiveStep] = React.useState(1);

 const handleStepClick = (stepNum: number, sectionId: string) => {
  setActiveStep(stepNum);
  handleGoToSection(sectionId);
};

  return (
    <div className="flex gap-4 items-center justify-start w-full mt-6 bg-neutral p-4 rounded-lg sticky top-16 z-10">
      {steps.map((step, index) => {
     
        const isActive = activeStep === step.num;

        return (
          <div key={step.num} className="contents">
            <button
              type="button"
              onClick={
              () => handleStepClick(step.num, step.sectionId)
              }
              className={
                isActive
                  ? "flex gap-2 bg-primary text-neutral text-sm font-semibold py-1 px-4 rounded-lg whitespace-nowrap cursor-pointer"
                  : "flex gap-2 text-xs text-darkText font-semibold py-1 px-4 rounded-lg whitespace-nowrap transition-all duration-300 hover:bg-greish cursor-pointer"
              }
            >
              <span
                className={
                  isActive
                    ? "w-4 h-4 flex items-center justify-center bg-neutral text-primary rounded-full text-xs"
                    : "w-4 h-4 flex items-center justify-center bg-greish rounded-full text-xs"
                }
              >
                {step.num}
              </span>
              {step.label}
            </button>
          </div>
        );
      })}
    </div>
  );
}

export default StepsBar;