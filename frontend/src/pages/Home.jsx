
import Hero from "../components/home/Hero";
import FeaturedProperties from "../components/property/FeaturedProperties";
import WhyChooseUs from "../components/home/WhyChooseUs";
import PopularCities from "../components/city/PopularCities";
import Statistics from "../components/home/Statistics";
import Testimonials from "../components/home/Testimonials";

function Home() {
  return (
    <>
      <Hero />
      <div data-reveal="true" className="scroll-reveal"><FeaturedProperties /></div>
      <div data-reveal="true" className="scroll-reveal"><WhyChooseUs /></div>
      <div data-reveal="true" className="scroll-reveal"><PopularCities /></div>
      <div data-reveal="true" className="scroll-reveal"><Statistics /></div>
      <div data-reveal="true" className="scroll-reveal"><Testimonials /></div>
    </>
  );
}

export default Home;