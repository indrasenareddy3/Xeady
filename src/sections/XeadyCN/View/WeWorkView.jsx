import { _testimonials } from 'src/_mock';
import Header from 'src/layouts/main/header';
import Footer from 'src/layouts/main/footer';

import ElearningOurClients from 'src/sections/_elearning/elearning-our-clients';
import MarketingTestimonial from 'src/sections/_marketing/testimonial/marketing-testimonial';
import MarketingLandingFreeSEO from 'src/sections/_marketing/landing/marketing-landing-free-seo';

import Process from '../WeWork Components/Process';

export default function WeWorkView() {
  return (
    <>
      <Header />
      <ElearningOurClients />
      <Process />
      <MarketingTestimonial testimonials={_testimonials} />
      <MarketingLandingFreeSEO />

      <Footer />
    </>
  );
}
