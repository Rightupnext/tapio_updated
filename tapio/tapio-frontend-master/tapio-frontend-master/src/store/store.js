import { configureStore } from "@reduxjs/toolkit";
import userReducer from "./slices/userSlice";
import categoryReducer from "./slices/category.slice";
import productReducer from "./slices/product.slice";
import bannerReducer from "./slices/banner.slice";
import inventoryReducer from "./slices/inventory.slice";
import cartReducer from "./slices/cart.slice";
import ordersReducer from "./slices/order.slice";
import nfcDesignReducer from "./slices/nfcDesign.slice";
import navigationReducer from "./slices/navigationSlice";
import shiprocketReducer from "./slices/shiprocketSlice";
import companyProfileReducer from "./slices/companyProfile.slice";
import GenerateUniqueRoutesReducer from "./slices/GenerateUniqueRoutes.slice"
import nfcCardFormReducer from "./slices/nfcCardForm.slice"
import bulkOrderReducer from "./slices/bulkOrderSlice"
import analyticsReducer from "./slices/analytics.slice";
export const store = configureStore({
  reducer: {
    analytics: analyticsReducer,
    navigation: navigationReducer,  
    users: userReducer,
    categories: categoryReducer,
    products: productReducer,
    banners: bannerReducer,
    inventory: inventoryReducer,
    cart: cartReducer,
    shiprocket: shiprocketReducer,
    companyProfile: companyProfileReducer,
    orders: ordersReducer,
    nfcDesign: nfcDesignReducer,
    generateUniqueRoutes:GenerateUniqueRoutesReducer,
    nfcCardForm:nfcCardFormReducer,
    bulkOrder:bulkOrderReducer,
  },
});
