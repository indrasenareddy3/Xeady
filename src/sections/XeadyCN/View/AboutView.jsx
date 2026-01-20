import { Container, Typography } from '@mui/material';

import Header from 'src/layouts/main/header';
import Footer from 'src/layouts/main/footer';
import {
  _tours,
  _members,
  _testimonials,
} from 'src/_mock';

import ElearningOurClients from 'src/sections/_elearning/elearning-our-clients';
import TravelLandingHero from 'src/sections/_travel/landing/travel-landing-hero';
import ElearningTeamAbout from 'src/sections/_elearning/team/elearning-team-about';
import MarketingAboutStory from 'src/sections/_marketing/about/marketing-about-story';
import TravelAboutOurVision from 'src/sections/_travel/about/travel-about-our-mission';
// import MarketingAbout from 'src/sections/_marketing/about/marketing-about';
import MarketingLandingAbout from 'src/sections/_marketing/landing/marketing-landing-about';
import MarketingLandingFreeSEO from 'src/sections/_marketing/landing/marketing-landing-free-seo';
import ElearningAboutCoreValues from 'src/sections/_elearning/about/elearning-about-core-values';

import HomeTestimonial from '../HomeComponents/HomeTestimonial';
import OfferTemplate from '../AboutCompany Components/OfferTemplate';
// import CoreValuesNew from "../AboutCompany Components/CoreValuesNew";
import OfferTemplate2 from '../AboutCompany Components/OfferTemplate2';
// import CareerContactView from "src/sections/_career/view/career-contact-view";
// import TravelOurClients from "src/sections/_travel/travel-our-clients";

import Awards from './Awards';
import CategoryHotNew from '../HomeComponents/CategoryHotNew';

export default function AboutView() {
  const ICONS = [
    '/assets/icons/ic_money.svg',
    '/assets/icons/ic_marketing_bullhorn.svg',
    '/assets/icons/ic_creativity.svg',
    '/assets/icons/ic_web_programming.svg',
    '/assets/icons/ic_chip.svg',
    '/assets/icons/ic_customer_service.svg',
    '/assets/icons/ic_stethoscope.svg',
    '/assets/icons/ic_banking.svg',
  ];

  const CategoryHot2 = [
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

  const _mockTour = _tours[0];

  return (
    <>
      <Header />
      {/* <MarketingAbout /> */}
      <br />
      <br />
      <br />
      <TravelLandingHero tours={_tours.slice(0, 5)} />

      <MarketingLandingAbout />
      {/* <MarketingOurClients /> */}
      <ElearningOurClients />
      {/* <TravelOurClients brands={_brands} /> */}
      <Container
        sx={{
          pt: { xs: 6, md: 6 },
          pb: { xs: 6, md: 6 },
        }}
      >
        <Typography
          variant="h2"
          sx={{ textAlign: 'center', marginBottom: '-4rem', marginTop: '4rem' }}
        >
          Quick Facts & Financials
        </Typography>
        <CategoryHotNew categories={CategoryHot2} />
      </Container>
      <TravelAboutOurVision />
      {/* <CareerLandingHotCategories
                categories={categoriesData} /> */}
      {/* <Sec8 /> */}

      <MarketingAboutStory />

      {/* <MarketingAboutCoreValues /> */}
      <OfferTemplate />
      <ElearningAboutCoreValues />
      <OfferTemplate2 />
      <br />
      <br />
      <br />
      {/* <TravelTourDetailsGallery images={_mockTour.gallery} /> */}
      <ElearningTeamAbout members={_members} />
      <Awards />
      <HomeTestimonial testimonials={_testimonials} />
      {/* <CareerContactView /> */}
      {/* <TravelTeam
                members={members} /> */}
      {/* <MarketingTeamAbout /> */}

      {/* <MarketingTestimonial /> */}
      <MarketingLandingFreeSEO />

      <Footer />
    </>
  );
}
