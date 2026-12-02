import { MapPin, Zap } from "lucide-react";

export default function RecentUpdates({ updates = [] }) {
  return (
    <div className="px-4 pt-1 pb-4">
      <h2 className="text-[13px] font-black text-gray-900 mb-3">
        Recent Updates
      </h2>

      <div className="space-y-3">
        {updates.length === 0 ? (
          <p className="text-xs text-gray-400">No updates yet</p>
        ) : (
          updates.map((u, i) => (
            <div key={i} className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-xl bg-gray-100 flex items-center justify-center flex-shrink-0">
                {u.icon === "pin" ? (
                  <MapPin size={14} className="text-gray-500" />
                ) : (
                  <Zap size={14} className="text-gray-500" />
                )}
              </div>

              <div className="pt-0.5">
                <p className="text-[12px] font-semibold text-gray-800">
                  {u.text}
                </p>
                <p className="text-[11px] text-gray-400 mt-0.5">{u.time}</p>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}