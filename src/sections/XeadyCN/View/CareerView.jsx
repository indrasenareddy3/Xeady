import Header from 'src/layouts/main/header';
import Footer from 'src/layouts/main/footer';
// import MarketingServicesBenefits from "src/sections/_marketing/services/marketing-services-benefits";
import CareerLandingPage from 'src/pages/career/landing';

import CareerNewsletter from 'src/sections/_career/career-newsletter';
import TravelLandingToursByCity from 'src/sections/_travel/landing/travel-landing-tours-by-city';
// import MarketingServicesInclude from "src/sections/_marketing/services/marketing-services-include"   ;

import { Container, Typography } from '@mui/material';

import KeyFeau from '../Career Components/KeyFeau';
import CategoryHotNew from '../HomeComponents/CategoryHotNew';

export default function CareerView() {
  const Perks = [
    {
      id: '1',
      coverUrl: 'https://cdn-icons-png.flaticon.com/128/3135/3135673.png',
      location: 'Competitive salary',
    },
    {
      id: '2',
      coverUrl: 'https://cdn-icons-png.flaticon.com/128/4348/4348530.png',
      location: 'Sick and “life happens” days',
    },
    {
      id: '3',
      coverUrl: 'https://cdn-icons-png.flaticon.com/128/3126/3126507.png',
      location: 'Paid holidays',
    },
    {
      id: '4',
      coverUrl: 'https://cdn-icons-png.flaticon.com/128/3060/3060795.png',
      location: 'Paid parental leave',
    },
    {
      id: '5',
      coverUrl: 'https://cdn-icons-png.flaticon.com/128/7268/7268463.png',
      location: 'Paid training programs',
    },
    {
      id: '6',
      coverUrl: 'https://cdn-icons-png.flaticon.com/128/2666/2666513.png',
      location: 'Regular Rewards and benefits',
    },
    {
      id: '7',
      coverUrl: 'https://cdn-icons-png.flaticon.com/128/2686/2686222.png',
      location: 'Periodic activities',
    },
    {
      id: '8',
      coverUrl: 'https://cdn-icons-png.flaticon.com/128/5455/5455731.png',
      location: 'Work on exciting clients',
    },
    {
      id: '9',
      coverUrl: 'https://cdn-icons-png.flaticon.com/128/7145/7145099.png',
      location: 'No stressful commute',
    },
    {
      id: '10',
      coverUrl: 'https://cdn-icons-png.flaticon.com/128/13068/13068207.png',
      location: 'Medical Benefits',
    },
    {
      id: '11',
      coverUrl: 'https://cdn-icons-png.flaticon.com/128/2831/2831143.png',
      location: 'No committees ',
    },
    {
      id: '12',
      coverUrl: 'https://cdn-icons-png.flaticon.com/128/14118/14118830.png',
      location: 'Flexible work timings',
    },
  ];

  const CareerCards = [
    {
      id: 1,
      icon: 'https://cdn-icons-png.flaticon.com/128/7889/7889802.png',
      name: 'Frontend',
      totalJobs: 497,
    },
    {
      id: 2,
      icon: 'https://cdn-icons-png.flaticon.com/128/8099/8099237.png',
      name: 'Backend',
      totalJobs: 763,
    },
    {
      id: 3,
      icon: 'https://cdn-icons-png.flaticon.com/128/4547/4547604.png',
      name: 'Presales',
      totalJobs: 684,
    },
    {
      id: 4,
      icon: 'https://cdn-icons-png.flaticon.com/128/5034/5034964.png',
      name: 'Sales',
      totalJobs: 451,
    },
    {
      id: 5,
      icon: 'https://cdn-icons-png.flaticon.com/128/2977/2977836.png',
      name: 'SEO',
      totalJobs: 433,
    },
    {
      id: 6,
      icon: 'https://cdn-icons-png.flaticon.com/128/1349/1349937.png',
      name: 'Blockchain',
      totalJobs: 463,
    },
    {
      id: 7,
      icon: 'https://cdn-icons-png.flaticon.com/128/3234/3234971.png',
      name: 'Project Management',
      totalJobs: 951,
    },
    {
      id: 8,
      icon: 'https://cdn-icons-png.flaticon.com/128/3079/3079941.png',
      name: 'Content Writer',
      totalJobs: 194,
    },
  ];

  return (
    <>
      <Header />
      <br />
      <br />
      <br />
      <CareerLandingPage />

      <Container>
        <Typography
          variant="h2"
          sx={{ textAlign: 'center', marginTop: '3rem', marginBottom: '-4rem' }}
        >
          Jobs By Categories
        </Typography>

        <CategoryHotNew categories={CareerCards} />
      </Container>
      <KeyFeau />
      <TravelLandingToursByCity tours={Perks} />
      <br />
      <CareerNewsletter />

      <Footer />
    </>
  );
}
