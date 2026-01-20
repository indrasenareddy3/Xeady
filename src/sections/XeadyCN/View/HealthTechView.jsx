import { Stack, Container, Typography } from '@mui/material';

import { _testimonials } from 'src/_mock';
import Header from 'src/layouts/main/header';
import Footer from 'src/layouts/main/footer';

import MarketingLandingFaqs from 'src/sections/_marketing/landing/marketing-landing-faqs';
import MarketingTestimonial from 'src/sections/_marketing/testimonial/marketing-testimonial';
import MarketingLandingFreeSEO from 'src/sections/_marketing/landing/marketing-landing-free-seo';

import WhyRe from '../Retail Components/WhyRe';
import IndPosts from '../Retail Components/IndPosts';
import WebServices from '../Web Components/WebServices';
import HealthHero from '../HealTech Components/HealthHero';
import HealServices from '../HealTech Components/HealServices';

export default function HealthTechView() {
  const HealthServe = [
    {
      id: '1',
      avatarUrl: 'https://cdn-icons-png.flaticon.com/128/6528/6528199.png',
      name: 'Custom EHR/EMR Integrations',
      role: 'Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor. Aenean massa. Cum sociis natoque penatibus et magnis dis parturient montes,',
      ratingNumber: 'Learn more',
    },
    {
      id: '2',
      avatarUrl: 'https://cdn-icons-png.flaticon.com/128/3159/3159310.png',
      name: 'ePrescriptions',
      role: 'Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor. Aenean massa. Cum sociis natoque penatibus et magnis dis parturient montes,',
      ratingNumber: 'Learn more',
    },
    {
      id: '3',
      avatarUrl: 'https://cdn-icons-png.flaticon.com/128/977/977597.png',
      name: 'Online Appointment Booking',
      role: 'Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor. Aenean massa. Cum sociis natoque penatibus et magnis dis parturient montes,',
      ratingNumber: 'Learn more',
    },
    {
      id: '4',
      avatarUrl: 'https://cdn-icons-png.flaticon.com/128/11987/11987373.png',
      name: 'Doctor and Patient Profiles',
      role: 'Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor. Aenean massa. Cum sociis natoque penatibus et magnis dis parturient montes,',
      ratingNumber: 'Learn more',
    },
    {
      id: '5',
      avatarUrl: 'https://cdn-icons-png.flaticon.com/128/9784/9784585.png',
      name: 'Billing and Invoice',
      role: 'Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor. Aenean massa. Cum sociis natoque penatibus et magnis dis parturient montes,',
      ratingNumber: 'Learn more',
    },
    {
      id: '6',
      avatarUrl: 'https://cdn-icons-png.flaticon.com/128/2792/2792279.png',
      name: 'IoT Connectivity',
      role: 'Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor. Aenean massa. Cum sociis natoque penatibus et magnis dis parturient montes,',
      ratingNumber: 'Learn more',
    },
    {
      id: '7',
      avatarUrl: 'https://cdn-icons-png.flaticon.com/128/13619/13619296.png',
      name: 'Insights and Analytics',
      role: 'Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor. Aenean massa. Cum sociis natoque penatibus et magnis dis parturient montes,',
      ratingNumber: 'Learn more',
    },
    {
      id: '8',
      avatarUrl: 'https://cdn-icons-png.flaticon.com/128/13619/13619296.png',
      name: 'Video and Audio Calls',
      role: 'Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor. Aenean massa. Cum sociis natoque penatibus et magnis dis parturient montes,',
      ratingNumber: 'Learn more',
    },
    {
      id: '9',
      avatarUrl: 'https://cdn-icons-png.flaticon.com/128/13619/13619296.png',
      name: 'Chatbot Flow',
      role: 'Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor. Aenean massa. Cum sociis natoque penatibus et magnis dis parturient montes,',
      ratingNumber: 'Learn more',
    },
    {
      id: '10',
      avatarUrl: 'https://cdn-icons-png.flaticon.com/128/13619/13619296.png',
      name: 'Smart Searches to Find Doctors',
      role: 'Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor. Aenean massa. Cum sociis natoque penatibus et magnis dis parturient montes,',
      ratingNumber: 'Learn more',
    },
  ];

  const Finposts = [
    {
      id: 1,
      title: 'UI/UX Development of Saas App for Data Science ',
      description:
        'Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor. Aenean massa. Cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus.',
      coverUrl: 'https://unsplash.com/photos/person-holding-white-and-blue-click-pen-fSWQPBxqClg',
    },
    {
      id: 2,
      title: 'End-to-end Data Engineering Work for a Leading NonProfit',
      description:
        'Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor. Aenean massa. Cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus.',
      coverUrl: 'https://unsplash.com/photos/person-holding-white-and-blue-click-pen-fSWQPBxqClg',
    },
    {
      id: 3,
      title: 'Django CRM Updates and Maintenance for Leading AutoParts Distributor',
      description:
        'Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor. Aenean massa. Cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus.',
      coverUrl: 'https://unsplash.com/photos/person-holding-white-and-blue-click-pen-fSWQPBxqClg',
    },
  ];

  return (
    <>
      <Header />
      <HealthHero />
      <HealServices />
      <Container>
        <Stack sx={{ textAlign: 'center', marginTop: '2rem' }} spacing={3}>
          <Typography variant="h2">
            Our Innovative Healthcare Apps Have Attracted New Users Across the Web and Mobile
            Because of the Following Rich Capabilities We Incorporated
          </Typography>
          <Typography
            variant="body"
            sx={{ fontFamily: 'sans-serif', fontSize: '19px', color: 'text.secondary' }}
          >
            Lorem ipsum dolor sit amet, consectetuer adipiscing elit.
          </Typography>
        </Stack>
      </Container>
      <WebServices teachers={HealthServe} />
      {/* <Price plans={_pricingMarketing2} /> */}
      <WhyRe />
      <IndPosts posts={Finposts} />
      <MarketingLandingFaqs />
      <MarketingTestimonial testimonials={_testimonials} />
      <MarketingLandingFreeSEO />

      <Footer />
    </>
  );
}
