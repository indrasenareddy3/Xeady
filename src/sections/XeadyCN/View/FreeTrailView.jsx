import { Button, Container } from '@mui/material';

import Header from 'src/layouts/main/header';
import Footer from 'src/layouts/main/footer';
import { _tours, _testimonials, _pricingMarketing } from 'src/_mock';

import PricingMarketing from 'src/sections/pricing/marketing/pricing-marketing';
import MarketingTestimonial from 'src/sections/_marketing/testimonial/marketing-testimonial';
import TravelTourDetailsSummary from 'src/sections/_travel/details/travel-tour-details-summary';
import MarketingLandingFreeSEO from 'src/sections/_marketing/landing/marketing-landing-free-seo';

import CardWork from '../FreeT components/CardWork';
import LandHero from '../FreeT components/LandHero';
import TrailWorks from '../FreeT components/TrailWorks';
import Experience from '../FreeT components/Experience';
import CategoryHotNew from '../HomeComponents/CategoryHotNew';

export default function FreeTrailView() {
  const _mockTour = _tours[0];

  const CardData = [
    {
      id: '1',
      icon: 'https://cdn-icons-png.flaticon.com/128/2542/2542041.png',
      name: '2003',
      totalJobs: 'Established',
    },
    {
      id: '2',
      icon: 'https://cdn-icons-png.flaticon.com/128/2476/2476725.png',
      name: '1000+',
      totalJobs: 'Number of Employees',
    },
    {
      id: '3',
      icon: 'https://cdn-icons-png.flaticon.com/128/4011/4011213.png',
      name: '25,000',
      totalJobs: 'Sq.ft. Global Delivery Centre',
    },
    {
      id: '4',
      icon: 'https://cdn-icons-png.flaticon.com/128/5153/5153720.png',
      name: '237+',
      totalJobs: 'Clients Worldwide',
    },
    {
      id: '5',
      icon: 'https://cdn-icons-png.flaticon.com/128/10092/10092694.png',
      name: 'TOP 1%',
      totalJobs: 'Developers in India',
    },
    {
      id: '6',
      icon: 'https://cdn-icons-png.flaticon.com/128/3135/3135763.png',
      name: 'Certifications',
      totalJobs: 'CMMI Level 3',
    },
    {
      id: '7',
      icon: 'https://cdn-icons-png.flaticon.com/128/707/707675.png',
      name: '150+ Reviews',
      totalJobs: 'Join 150+ Satisfied Customers!',
    },
    {
      id: '8',
      icon: 'https://cdn-icons-png.flaticon.com/128/3395/3395949.png',
      name: '25+',
      totalJobs: 'Awards in the Last 9 Years',
    },
  ];
  return (
    <>
      <Header />
      <br />
      <br />
      <br />
      <LandHero />
      <TrailWorks />
      <CardWork />
      <main style={{ backgroundColor: '#f2f2f2' }}>
        <PricingMarketing plans={_pricingMarketing} />
      </main>
      <Experience />
      <CategoryHotNew categories={CardData} />
      <Container style={{ textAlign: 'center', marginBottom: '6rem', marginTop: '-2rem' }}>
        <Button
          variant="contained"
          color="inherit"
          size="large"
          href="/ContactUS
                "
        >
          BOOK A CALL
        </Button>
      </Container>
      <br />
      <br />
      <br />
      <br />
      <br />
      <TravelTourDetailsSummary tour={_mockTour} />
      <MarketingTestimonial testimonials={_testimonials} />
      <MarketingLandingFreeSEO />

      <Footer />
    </>
  );
}
