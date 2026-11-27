import { StoreProvider } from "@/components/Store";
import SmoothScroll from "@/components/SmoothScroll";
import Ticker from "@/components/Ticker";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Categories from "@/components/Categories";
import Shop from "@/components/Shop";
import HowItWorks from "@/components/HowItWorks";
import QuoteWall from "@/components/QuoteWall";
import Footer from "@/components/Footer";
import Overlays from "@/components/Overlays";

export default function Page() {
  return (
    <StoreProvider>
      <SmoothScroll />
      <Ticker />
      <Header />
      <main id="top">
        <Hero />
        <Categories />
        <Shop />
        <HowItWorks />
        <QuoteWall />
      </main>
      <Footer />
      <Overlays />
    </StoreProvider>
  );
}
