import { MessageCircle } from "lucide-react";

export default /** Support CTA */
function SupportBanner() {
  return (
    <div className="mx-4 mb-6 rounded-2xl bg-gray-50 border border-gray-100 px-4 py-4 text-center">
      <p className="text-[13px] font-black text-gray-900 mb-1">
        Need help with your order?
      </p>
      <p className="text-[11px] text-gray-400 mb-3 leading-snug">
        Our support team is available 24/7 to assist you.
      </p>
      <button className="w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 active:scale-[0.98] text-white text-[13px] font-bold py-2.5 rounded-xl transition-all shadow-md shadow-blue-200/60">
        <MessageCircle size={15} />
        Chat with Support
      </button>
    </div>
  );
}