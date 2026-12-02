import { Routes, Route, useLocation, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { initSocket } from "./utils/socket";
import DashboardLayout from "./admin/DashboardLayout";
import Auth from "./admin/Auth";
import PublicRoute from "./PublicRoute";
import PrivateRoute from "./PrivateRoute";
import PrimaryNavbar from "./components/navbar/PrimaryNavbar";
import SecondaryNavbar from "./components/navbar/SecondaryNavbar";
import Footer from "./components/sections/footer";
import HomePage from "./pages/homepage";

import CartSidebar from "./pages/cart";
import SingleProduct from "./pages/SingleProduct";
import Collection from "./pages/collection";
import CheckoutPage from "./pages/checkout";

import ScrollToTop from "./ScrollToTop";
import WhatsAppFloat from "./WhatsAppFloat";
import Analytics from "./admin/Analytics";
import { fetchMe, setAuthChecked } from "./store/slices/userSlice";
import { getCart } from "./store/slices/cart.slice";
import CategoryManagement from "./admin/CategoryManagement";
import ProductManagement from "./admin/ProductManagement";
import BannerManagement from "./admin/BannerManagement";
import InventoryManagement from "./admin/InventoryManagement";
import OrderManagement from "./admin/ordermanagement/OrderManagement";
import RoleManagement from "./admin/RoleManagement";
import LogisticsAnalytics from "./admin/LogisticsAnalytics";
import SnacksProfile from "./admin/SnacksProfile";
import About from "./pages/About";
import CardDesigner from "./pages/userCardDesign/Carddesigner";
import OrderHistory from "./pages/orderHistory/OrderHistory";
import TrackOrder from "./pages/orderHistory/TrackOrder";


import CustomcardDesignManagement from "./admin/CustomcardDesignManagement";
import NFCCardFormEditor from "./admin/NFCCardFormEditor/NFCCardFormEditor";
import { clearRedirect } from "./store/slices/navigationSlice";
import { useSocketEvents } from "./hooks/useSocketEvents";
import TabBar from "./components/TabBar";
import { PreviewCardByRoute } from "./admin/NFCCardFormEditor/PreviewCard";
import NFCUploadForm from "./client/components/BulkUploadModal/NFCUploadForm";
import CustomeCardCategory from "./pages/userCardDesign/CustomeCardCategory";
import BulkManagement from "./admin/Bulkmanagement";
import NFCContactPage from "./pages/Nfccontactpage";
function App() {
  const dispatch = useDispatch();
  const location = useLocation();
  const navigate = useNavigate();
  const redirectTo = useSelector((state) => state.navigation.redirectTo);
  // ✅ TRUE for admin pages
  const isAdminRoute = location.pathname.startsWith("/admin");

  // ✅ TRUE for login page
  const isAuthPage = location.pathname === "/login";

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token && token.split(".").length === 3) {
      dispatch(fetchMe())
        .unwrap()
        .then(() => {
          dispatch(getCart());
        })
        .catch(() => {});
    } else {
      dispatch(setAuthChecked());
    }
  }, [dispatch]);

  useEffect(() => {
    if (redirectTo) {
      navigate(redirectTo);
      dispatch(clearRedirect());
    }
  }, [redirectTo]);
  const userId = "USER_ID_FROM_AUTH";

  useEffect(() => {
    initSocket(userId);
  }, []);
  useSocketEvents();

  // check if route starts with /published
  const isPreviewPage = location.pathname.startsWith("/published");
  return (
    <>
      <ScrollToTop />

      {/* ✅ Show navbars only if NOT admin and NOT login page */}
      {!isAdminRoute && !isAuthPage && !isPreviewPage && (
        <>
          <PrimaryNavbar />
          <SecondaryNavbar />
          <CartSidebar />
        </>
      )}
      <Routes>
        {/* Public routes */}
        <Route path="/" element={<HomePage />} />

        <Route path="/about-us" element={<About />} />
        <Route path="/custom-design" element={<CustomeCardCategory />} />
        <Route path="/custom-design/:slug" element={<CardDesigner />} />
        <Route path="/contact" element={<NFCContactPage />} />

        <Route path="/:slug/:name" element={<SingleProduct />} />
        <Route path="/orders" element={<OrderHistory />} />
        <Route path="/track-order" element={<TrackOrder />} />

        <Route path="/collection" element={<Collection />} />
        <Route path="/collection/:slug" element={<Collection />} />

        <Route path="/checkout" element={<CheckoutPage />} />
        <Route
          path="nfc-card-form-editor/:route"
          element={<NFCCardFormEditor />}
        />
        <Route path="published/:route" element={<PreviewCardByRoute />} />
        <Route path="/bulk-upload" element={<NFCUploadForm />} />

        {/* Public route */}
        {/* <Route path="/" element={<HomePage />} /> */}
        <Route
          path="/login"
          element={
            <PublicRoute>
              <Auth />
            </PublicRoute>
          }
        />

        {/* Admin routes */}
        <Route
          path="/admin/*"
          element={
            <PrivateRoute allowedRoles={["admin"]}>
              <DashboardLayout />
            </PrivateRoute>
          }
        >
          <Route index element={<Analytics />} />
          <Route path="delivery" element={<LogisticsAnalytics />} />
          <Route path="banner" element={<BannerManagement />} />
          <Route path="inventory" element={<InventoryManagement />} />
          <Route path="category" element={<CategoryManagement />} />
          <Route path="product" element={<ProductManagement />} />
          <Route path="order" element={<OrderManagement />} />
          <Route path="user" element={<RoleManagement />} />

          <Route path="profile" element={<SnacksProfile />} />
          
          <Route
            path="customcard-design-management"
            element={<CustomcardDesignManagement />}
          />
          <Route path="published/:route" element={<PreviewCardByRoute />} />
          <Route
            path="nfc-card-form-editor/:route"
            element={<NFCCardFormEditor />}
          />
          <Route path="published/:route" element={<PreviewCardByRoute />} />
          <Route path="bulk-orders" element={<BulkManagement />} />
        </Route>
      </Routes>

      {/* Footer & WhatsApp float */}
      {!isAdminRoute && !isAuthPage && !isPreviewPage && <Footer />}
      {!isAdminRoute && !isAuthPage && <WhatsAppFloat />}
      {!isAdminRoute && !isAuthPage &&<TabBar />}
    </>
  );
}

export default App;
