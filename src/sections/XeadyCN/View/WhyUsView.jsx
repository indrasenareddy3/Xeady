import { _testimonials } from 'src/_mock';
import Header from 'src/layouts/main/header';

import MarketingTestimonial from 'src/sections/_marketing/testimonial/marketing-testimonial';

// import Section2 from "../HomeComponents/Section2";

// import Sec10 from "../HomeComponents/Sec10";
// import ContactForm from "../HomeComponents/ContactForm";
import Footer from 'src/layouts/main/footer';

import ElearningOurClients from 'src/sections/_elearning/elearning-our-clients';
import MarketingServices from 'src/sections/_marketing/services/marketing-services';
import MarketingLandingFreeSEO from 'src/sections/_marketing/landing/marketing-landing-free-seo';
import CareerLandingForRecruiters from 'src/sections/_career/landing/career-landing-for-recruiters';

import GetMore from '../WhyUsComponents/GetMore';
import CareABout from '../WhyUsComponents/CareAbout';

export default function WhyUsView() {
  return (
    <>
      <Header />
      {/* <Partner /> */}
      <br />
      <br />
      <br />
      <CareerLandingForRecruiters />
      <ElearningOurClients />
      <GetMore />
      <MarketingServices />
      <CareABout />
      <MarketingTestimonial testimonials={_testimonials} />
      <MarketingLandingFreeSEO />

      <Footer />
    </>
  );
}
