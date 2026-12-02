import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { ShoppingCartOutlined, HistoryOutlined,LogoutOutlined  } from "@ant-design/icons";
import { useDispatch, useSelector } from "react-redux";
import { useCart } from "../context/CartContext";
import { logOutUser } from "../store/slices/userSlice";
/* ───────── ICONS ───────── */
const HomeIcon = ({ active }) => (
  <svg
    width="22"
    height="22"
    viewBox="0 0 24 24"
    fill="none"
    stroke={active ? "#818cf8" : "rgba(255,255,255,0.28)"}
    strokeWidth="1.8"
    strokeLinejoin="round"
  >
    <path d="M3 9.5L12 3l9 6.5V20a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9.5z" />
    <path d="M9 21V12h6v9" strokeLinecap="round" />
  </svg>
);

const CardsIcon = ({ active }) => (
  <LogoutOutlined
    className={`!text-xl ${
      active ? "text-indigo-400" : "!text-white/30"
    }`}
  />
);

const NfcIcon = () => (
  <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
    <circle cx="12" cy="12" r="3" stroke="#fff" strokeWidth="2" />
    <path
      d="M6.3 6.3a8 8 0 0 0 0 11.4M17.7 6.3a8 8 0 0 1 0 11.4"
      stroke="#fff"
      strokeWidth="2"
      strokeLinecap="round"
    />
    <path
      d="M3.5 3.5a15 15 0 0 0 0 17M20.5 3.5a15 15 0 0 1 0 17"
      stroke="rgba(255,255,255,0.5)"
      strokeWidth="2"
      strokeLinecap="round"
    />
  </svg>
);

const ScanIcon = ({ active, count = 0 }) => (
  <div className="relative">
    <ShoppingCartOutlined
      className={`!text-xl ${active ? "!text-[#818cf8]" : "!text-white/30"}`}
    />

    {count > 0 && (
      <span className="absolute -top-2 -right-2 bg-red-500 text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center">
        {count}
      </span>
    )}
  </div>
);

const ProfileIcon = ({ active }) => (
  <HistoryOutlined
    className={`!text-xl ${active ? "!text-indigo-400" : "!text-white/30"}`}
  />
);
const ROUTES = {
  home: "/",
  tap: "/tap",
  scan: "/scan",
  cards: "/cards",
  profile: "/orders",
};
/* ───────── TABS ───────── */
const TABS = [
  { id: "home", label: "Home", Icon: HomeIcon },
  { id: "profile", label: "Order History", Icon: ProfileIcon },
  { id: "tap", label: "Cards", Icon: null },
  { id: "scan", label: "Cart", Icon: ScanIcon },
  { id: "cards", label: "Logout", Icon: CardsIcon },
];

/* ───────── COMPONENT ───────── */
export default function TabBar({ activeTab, onTabChange }) {
  const dispatch = useDispatch();
  const { setIsCartOpen } = useCart();
  const [active, setActive] = useState(activeTab || "home");
  const [visible, setVisible] = useState(true);
  const navigate = useNavigate();
  const cartItems = useSelector((state) => state.cart.items);
  // API uses "cartQuantity"
  const cartCount = cartItems.reduce(
    (acc, item) => acc + (item.cartQuantity || 0),
    0,
  );
  useEffect(() => {
    let lastScrollY = window.scrollY;

    const handleScroll = () => {
      const currentScroll = window.scrollY;

      // avoid flicker
      if (Math.abs(currentScroll - lastScrollY) < 10) return;

      if (currentScroll > lastScrollY) {
        // ⬇️ scroll down → hide
        setVisible(false);
      } else {
        // ⬆️ scroll up → show
        setVisible(true);
      }

      // always show at top
      if (currentScroll < 50) {
        setVisible(true);
      }

      lastScrollY = currentScroll;
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleTab = (id) => {
    setActive(id);

    if (id === "scan") {
      setIsCartOpen(true);
      return;
    }
    if (id === "cards") {
      dispatch(logOutUser());
       navigate("/login");
      return;
    }
    if (id === "tap") {
      
       navigate("/collection");
      return;
    }

    navigate(ROUTES[id]);
  };

  return (
    <div
      className={`fixed bottom-0 left-0 right-0 z-50 md:hidden transition-transform duration-300 ${
        visible ? "translate-y-0" : "translate-y-full"
      }`}
    >
      <div className="h-[82px] bg-[#0d0d18] border-t border-white/[0.07] flex items-center justify-around px-2 pb-4">
        {TABS.map((tab) => {
          if (tab.id === "tap") {
            return (
              <div
                key="tap"
                className="flex flex-col items-center flex-[0_0_72px] cursor-pointer -mt-7"
                onClick={() => handleTab("tap")}
              >
                <div className="relative">
                  <div
                    className={`absolute inset-[-6px] rounded-full border border-indigo-500/25 ${
                      active === "tap"
                        ? "opacity-100 animate-pulse"
                        : "opacity-0"
                    }`}
                  />
                  <button
                    className={`w-14 h-14 rounded-full flex items-center justify-center border-[3px] border-[#0d0d18] ${
                      active === "tap" ? "bg-violet-500" : "bg-indigo-500"
                    }`}
                  >
                    <NfcIcon />
                  </button>
                </div>
                <span
                  className={`text-[9px] font-bold mt-1 ${
                    active === "tap" ? "text-white/60" : "text-white/30"
                  }`}
                >
                  Cards
                </span>
              </div>
            );
          }

          const isActive = active === tab.id;

          return (
            <button
              key={tab.id}
              onClick={() => handleTab(tab.id)}
              className="flex flex-col items-center justify-center flex-1 h-full gap-1"
            >
              <tab.Icon active={isActive} count={cartCount} />
              <span
                className={`text-[10px] ${
                  isActive ? "text-white/90" : "text-white/30"
                }`}
              >
                {tab.label}
              </span>
              <div
                className={`w-1 h-1 rounded-full ${
                  isActive ? "bg-white/50" : "bg-transparent"
                }`}
              />
            </button>
          );
        })}
      </div>
    </div>
  );
}
