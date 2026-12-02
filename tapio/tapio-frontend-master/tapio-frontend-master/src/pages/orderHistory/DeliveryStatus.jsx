import { Check, Circle, Truck } from "lucide-react";

export default function DeliveryStatus({ steps = [], currentStep = 0 }) {
  return (
    <div className="px-4 pt-5">
      <h2 className="text-[16px] font-bold text-gray-900 mb-5">
        Delivery Status
      </h2>

      <div>
        {steps.map((step, i) => {
          const isLast = i === steps.length - 1;
          const done = i < currentStep;
          const active = i === currentStep;

          return (
            <div key={step.key} className="flex gap-4">

              {/* Timeline column */}
              <div className="flex flex-col items-center">
                
                {/* Icon */}
                <div className="relative">
                  {done ? (
                    <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center">
                      <Check size={16} className="text-white" />
                    </div>
                  ) : active ? (
                    <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center ring-4 ring-blue-200">
                      {step.key === "shipped" || step.key === "out_for_delivery" ? (
                        <Truck size={16} className="text-white" />
                      ) : (
                        <Circle size={14} className="text-white fill-white" />
                      )}
                    </div>
                  ) : (
                    <div className="w-8 h-8 rounded-full border-2 border-gray-300 bg-white" />
                  )}
                </div>

                {/* Line */}
                {!isLast && (
                  <div
                    className={`w-[2px] flex-1 ${
                      done || active ? "bg-blue-500" : "bg-gray-200"
                    }`}
                    style={{ minHeight: "36px" }}
                  />
                )}
              </div>

              {/* Text */}
              <div className="pb-6">
                <p
                  className={`text-[15px] font-semibold ${
                    done || active ? "text-gray-900" : "text-gray-400"
                  }`}
                >
                  {step.label}
                </p>

                <p
                  className={`text-[13px] ${
                    done || active ? "text-gray-500" : "text-gray-300"
                  }`}
                >
                  {step.date || "Waiting..."}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}