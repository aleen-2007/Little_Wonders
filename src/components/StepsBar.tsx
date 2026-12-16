import { useState } from "react";

interface StepItem {
  num: number;
  label: string;
  sectionId: string;
}

const steps: StepItem[] = [
  { num: 1, label: "Identity & Narrative", sectionId: "sec1" },
  { num: 2, label: "Media & Studio Imagery", sectionId: "sec2" },
  { num: 3, label: "Specifications & Materials", sectionId: "sec3" },
  { num: 4, label: "Pricing & Batch Inventory", sectionId: "sec4" },
];

function StepsBar() {
  const [activeStep, setActiveStep] = useState<number>(1);

  const handleGoToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleStepClick = (stepNum: number, sectionId: string) => {
    setActiveStep(stepNum);
    handleGoToSection(sectionId);
  };

  return (
    <nav
      aria-label="Creation steps"
      className="w-full min-w-0 mt-4 sm:mt-6 bg-neutral/95 backdrop-blur-xs p-2.5 sm:p-3.5 rounded-xl sticky top-14 sm:top-16 z-10 border border-black/5 shadow-2xs"
    >
      <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0 sm:flex-wrap">
        {steps.map((step) => {
          const isActive = activeStep === step.num;

          return (
            <button
              key={step.num}
              type="button"
              onClick={() => handleStepClick(step.num, step.sectionId)}
              className={
                isActive
                  ? "inline-flex items-center gap-2 bg-primary text-neutral text-xs sm:text-sm font-semibold py-2 px-3.5 rounded-lg whitespace-nowrap shrink-0 cursor-pointer transition-all duration-200"
                  : "inline-flex items-center gap-2 text-xs text-darkText font-semibold py-2 px-3.5 rounded-lg whitespace-nowrap shrink-0 transition-all duration-200 hover:bg-greish cursor-pointer"
              }
            >
              <span
                className={
                  isActive
                    ? "w-4 h-4 flex items-center justify-center bg-neutral text-primary rounded-full text-[11px] font-bold shrink-0"
                    : "w-4 h-4 flex items-center justify-center bg-greish text-darkText rounded-full text-[11px] font-bold shrink-0"
                }
              >
                {step.num}
              </span>
              <span>{step.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}

export default StepsBar;