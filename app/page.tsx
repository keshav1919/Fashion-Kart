

import Subscribe from "@/shared/components/home/subscribe";
import Arrivals from "@/shared/components/arrivals";
import Category from "@/shared/components/category";
import Discovry from "@/shared/components/discovry";
import Footer from "@/shared/components/footer";
import Header from "@/shared/components/header";
import FinishingTouch from "@/shared/components/home/FinishingTouch";
import Hero from "@/shared/components/home/hero";
import Trending from "@/shared/components/trending";


const header = () => {
  return (
    <>

      <Header />
      <Hero />
      <Category />
      <Trending />
      <Discovry />
      <Arrivals />
      <FinishingTouch />
      <Subscribe/>
      <Footer/>
    
    </>
  );
};

export default header;