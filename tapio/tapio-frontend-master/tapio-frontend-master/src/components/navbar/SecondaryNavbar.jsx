import React, { useState } from "react";
import {
  ShoppingCartOutlined,
  SearchOutlined,
  UserOutlined,
  MenuOutlined,
  CloseOutlined,
  LoginOutlined,
  LogoutOutlined,
} from "@ant-design/icons";
import { Dropdown, Space } from "antd";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import { useDispatch, useSelector } from "react-redux";
import { logOutUser } from "../../store/slices/userSlice";
import logo from "../../assets/logo.png";
const SecondaryNavbar = () => {
  const dispatch = useDispatch();
  const [activeLink, setActiveLink] = useState("Home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false); // search bar toggle
  const { setIsCartOpen } = useCart();
  const cartItems = useSelector((state) => state.cart.items);
  // API uses "cartQuantity"
  const cartCount = cartItems.reduce(
    (acc, item) => acc + (item.cartQuantity || 0),
    0,
  );
  const navigate = useNavigate();

  const navItems = [
    { name: "HOME", href: "/" },
    { name: "DESIGN YOUR CARD", href: "/custom-design" },
    { name: "CUSTOM UPLOAD", href: "/bulk-upload" },
    { name: "ABOUT", href: "/about-us" },
    { name: "PRODUCT", href: "/collection" },
    { name: "CONTACT", href: "/contact" },
  ];

  const handleLogout = async () => {
    await dispatch(logOutUser());
    navigate("/login");
  };
  const handleMenuClick = ({ key }) => {
    setUserMenuOpen(false);
    if (key === "2") {
      navigate("/orders");
    }
  };

  const items = [
    {
      key: "1",
      label: "My Account",
      disabled: true,
    },
    {
      type: "divider",
    },
    {
      key: "2",
      label: "My Orders",
      extra: "⌘P",
    },
    {
      type: "divider",
    },
    {
      key: "4",
      label: (
        <div
          className="flex items-center justify-between gap-2.5 whitespace-nowrap"
          onClick={(e) => e.stopPropagation()}
        >
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setUserMenuOpen(false);
              navigate("/login");
            }}
            className="inline-flex items-center gap-1.5 text-gray-700 hover:text-[#7424e1] font-medium cursor-pointer bg-transparent border-0 p-0 transition-colors"
          >
            <LoginOutlined />
            <span>Login</span>
          </button>
          <span className="text-gray-300 select-none">|</span>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setUserMenuOpen(false);
              handleLogout();
            }}
            className="inline-flex items-center gap-1.5 text-gray-700 hover:text-red-600 font-medium cursor-pointer bg-transparent border-0 p-0 transition-colors"
          >
            <LogoutOutlined />
            <span>Log out</span>
          </button>
        </div>
      ),
    },
  ];
  return (
    <header className="bg-white sticky top-0 z-50 border-b border-gray-200">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        {/* LOGO */}
        <Link to="/">
          <img src={logo} alt="Tapio" className="h-10 w-auto" />
        </Link>

        {/* DESKTOP NAV (LG ONLY) */}
        <nav className="hidden lg:flex items-center gap-2">
          {navItems.map((item) => (
            <Link
              key={item.name}
              to={item.href}
              onClick={() => setActiveLink(item.name)}
              className={`px-4 py-2 rounded-full font-medium transition-all ${
                activeLink === item.name
                  ? "border-2 border-[#7424e1] text-[#7424e1]"
                  : "border-2 border-transparent text-gray-700 hover:border-[#7424e1] hover:text-[#7424e1]"
              }`}
            >
              {item.name}
            </Link>
          ))}
        </nav>

        {/* ICONS */}
        <div className="flex items-center gap-5 relative">
          {/* SEARCH TOGGLE */}
          <button
            className="text-gray-700 hover:text-green-600 cursor-pointer hidden md:block"
            onClick={() => setSearchOpen(!searchOpen)}
          >
            <SearchOutlined className="text-lg" />
          </button>

          {/* CART */}
          <button onClick={() => setIsCartOpen(true)} className="relative hidden md:block">
            <ShoppingCartOutlined className="text-lg cursor-pointer" />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>
          <Dropdown
            open={userMenuOpen}
            onOpenChange={setUserMenuOpen}
            menu={{ items, onClick: handleMenuClick }}
          >
            <a onClick={(e) => e.preventDefault()} className="hidden md:block">
              <Space>
                <UserOutlined className="text-lg cursor-pointer" />
              </Space>
            </a>
          </Dropdown>

          {/* TOGGLE ICON (MD & BELOW) */}
          <button
            className="lg:hidden text-gray-700 hover:text-[#7424e1] cursor-pointer  transition-colors duration-300"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? (
              <CloseOutlined className="text-xl" />
            ) : (
              <MenuOutlined className="text-xl" />
            )}
          </button>
        </div>
      </div>

      {/* SEARCH BAR */}
      {searchOpen && (
        <div className="bg-white border-t border-gray-200 px-6 py-3 flex items-center justify-between w-full">
          <div className="flex items-center gap-2 w-full">
            <SearchOutlined className="text-gray-400 text-lg border-[#7424e1]" />
            <input
              type="text"
              placeholder="Search products..."
              className="w-full border-none outline-none text-gray-700 placeholder-gray-400"
            />
          </div>
          <button
            onClick={() => setSearchOpen(false)}
            className="text-gray-700 hover:text-[#7424e1] cursor-pointer"
          >
            <CloseOutlined className="text-lg cursor-pointer" />
          </button>
        </div>
      )}

      {/* MOBILE / TABLET MENU */}
      {menuOpen && (
        <div className="lg:hidden bg-white border-t border-gray-200 px-6 py-4 space-y-3">
          {navItems.map((item) => (
            <Link
              key={item.name}
              to={item.href}
              onClick={() => {
                setActiveLink(item.name);
                setMenuOpen(false);
              }}
              className={`block px-4 py-2 rounded-lg font-medium transition ${
                activeLink === item.name
                  ? " text-[#7424e1]"
                  : "text-gray-700 hover:bg-purple-50 hover:text-[#7424e1]"
              }`}
            >
              {item.name}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
};

export default SecondaryNavbar;
