import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts } from "../store/slices/product.slice";
import BrandMarquee from "../components/ui/BrandMarquee";
import BestSeller from "../components/sections/BestSeller";
import NewArrival from "../components/sections/NewArrival";

import Banner from "../components/Banner";
import WhyChooseUs from "../components/WhyChoose";
import Steps from "../components/Steps";
import EventSection from "../components/EventSection";
import NfcFeatureSection from "../components/NfcFeatureSection";
import ImageDisplay from "../components/ImageDisplay";
import Features from "../components/Features";
import Faq from "../components/Faq";
import { fetchCategories } from "../store/slices/category.slice";
const HomePage = () => {
  const dispatch = useDispatch();

  const { list: products, loading } = useSelector((s) => s.products);
  const { list: categories } = useSelector((s) => s.categories);
  // TEMP LOGIC – improve later
  
  useEffect(() => {
    if (!products.length) {
      dispatch(fetchProducts());
    }

    if (!categories.length) {
      dispatch(fetchCategories());
    }
  }, [dispatch, products.length, categories.length]);
  return (
    <div className="min-h-screen bg-[#FAF8F2]">
      <Banner />
      {/* New Arrivals */}
      <BrandMarquee categories={categories} />
      <NewArrival products={products} loading={loading} />
      {/* Best Sellers */}
      <BestSeller products={products} loading={loading} />
      <WhyChooseUs />
      <Steps />
      <EventSection />
      <NfcFeatureSection />
      <ImageDisplay />
      <Features />
      <Faq />
    </div>
  );
};

export default HomePage;
