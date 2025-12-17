import Hero from "../components/Hero";
import AboutSection from "../components/AboutSection";
import WhyPostTensioning from "../components/WhyPostTensioning";
import WhatMakesDifferent from "../components/WhatMakesDifferent";
import CoreServices from "../components/CoreServices";
import FeaturedProjects from "../components/FeaturedProjects";
import OurProcess from "../components/OurProcess";
import ContactCta from "../components/ContactCta";
import ImageCollage from "../components/ImageCollage";
function Home() {
  return (
    <>
      <Hero />
      <AboutSection />
      <WhyPostTensioning />
      <WhatMakesDifferent />
      <CoreServices />
      <FeaturedProjects />
      <OurProcess />
      <ContactCta />
      <ImageCollage />
    </>
  );
}

export default Home;