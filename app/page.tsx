import AboutUs from "@/components/AboutUs";
import Categories from "@/components/Categories";
import Features from "@/components/Features";
import Hero from "@/components/Hero";
import NewArrivals from "@/components/NewArrivals";
import NewsLetter from "@/components/NewsLetter";
import Popular from "@/components/Popular";

export default function Home() {
  return (
    <div>
      <Hero />
      <Categories />
      <NewArrivals />
      <Features />
      <Popular />
      <AboutUs />
      <NewsLetter />
    </div>
  );
}
