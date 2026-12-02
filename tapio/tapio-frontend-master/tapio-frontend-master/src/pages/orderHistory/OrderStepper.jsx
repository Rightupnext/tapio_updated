import { Check } from "lucide-react";

export default function OrderStepper({ steps = [], currentStep = 0 }) {
  return (
    <div className="flex items-center w-full mt-4 mb-2">
      {steps.map((step, index) => {
        const isCompleted = index < currentStep;
        const isActive = index === currentStep;
        const isLast = index === steps.length - 1;

        return (
          <div
            key={step.label}
            className="flex items-center flex-1 last:flex-none"
          >
            {/* Step circle */}
            <div className="flex flex-col items-center">
              <div
                className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold border-2 transition-all
                ${
                  isCompleted
                    ? "bg-blue-600 border-blue-600 text-white"
                    : isActive
                      ? "bg-white border-blue-600 text-blue-600"
                      : "bg-gray-100 border-gray-200 text-gray-400"
                }`}
              >
                {isCompleted ? (
                  <Check size={13} strokeWidth={3} />
                ) : (
                  <span className="w-2 h-2 rounded-full bg-current" />
                )}
              </div>

              {/* Step label */}
              <span
                className={`text-[10px] mt-1 font-medium whitespace-nowrap
                ${isCompleted || isActive ? "text-blue-600" : "text-gray-400"}`}
              >
                {step.label}
              </span>

              {/* Optional date */}
              <span className="text-[9px] text-gray-400">{step.date}</span>
            </div>

            {/* Connector */}
            {!isLast && (
              <div className="flex-1 mx-1 mb-4">
                <div
                  className={`h-0.5 w-full transition-all ${
                    isCompleted ? "bg-blue-600" : "bg-gray-200"
                  }`}
                />
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}