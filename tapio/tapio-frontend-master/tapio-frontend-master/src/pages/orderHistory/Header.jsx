import { ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function Header() {
  const navigate = useNavigate();

  return (
    <div className="md:hidden flex items-center gap-3 px-4 py-4 bg-white border-b border-gray-100 sticky top-0 z-10">
      <button
        onClick={() => navigate(-1)}
        className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors -ml-1"
      >
        <ArrowLeft size={18} className="text-gray-700" />
      </button>

      <div>
        <h1 className="text-base font-bold text-gray-900 leading-tight">
          My Orders
        </h1>
        <p className="text-xs text-gray-400">
          View and track your recent purchases
        </p>
      </div>
    </div>
  );
}
