import { Container, Typography } from '@mui/material';

import Header from 'src/layouts/main/header';
import Footer from 'src/layouts/main/footer';

import MarketingLandingFreeSEO from 'src/sections/_marketing/landing/marketing-landing-free-seo';

import TruSol from './TruSol';
import TruFeau from './TruFeau';
import TruFaqs from './TruFaqs';
import TruHero from './TruHero';
import Tsection1 from './Tsection1';
import Tsection2 from './Tsection2';

export default function TruView() {
  const Crux = [
    {
      id: '1',
      avatarUrl: 'https://cdn-icons-png.flaticon.com/128/6528/6528199.png',
      name: 'Legacy App Modernization',
      role: 'Modernize obsolete systems using our services to bring them back to life. We evaluate legacy applications, plan updates, and carry out smooth migrations to guarantee improved performance, scalability, and compliance with changing business requirements. Put your trust in us for your digital transformation.',
      ratingNumber: 'Learn more',
    },
    {
      id: '2',
      avatarUrl: 'https://cdn-icons-png.flaticon.com/128/3159/3159310.png',
      name: 'Blockchain',
      role: 'Utilize our blockchain services to discover the potential of decentralized technology. We are experts at creating blockchain solutions that are safe, open, and effective for your particular requirements. Our solutions promote trust, immutability, and creativity across a range of sectors.',
      ratingNumber: 'Learn more',
    },
    {
      id: '4',
      avatarUrl: 'https://cdn-icons-png.flaticon.com/128/977/977597.png',
      name: 'iOS App Development',
      role: 'Our proficiency in developing iOS apps will help you to enhance your brand. We design and develop user-focused apps that are compatible with the Apple ecosystem from conception to release. Your app will look great on every iOS device thanks to its sophisticated design and flawless functioning.',
      ratingNumber: 'Learn more',
    },
    {
      id: '5',
      avatarUrl: 'https://cdn-icons-png.flaticon.com/128/11987/11987373.png',
      name: 'Android App Development',
      role: 'Use our Android app development services to grow your business. Our knowledgeable staff creates and constructs unique apps that are tailored for the Android operating system. We create top-notch apps that connect with your audience, from user-friendly UIs to strong backend systems.',
      ratingNumber: 'Learn more',
    },
    {
      id: '6',
      avatarUrl: 'https://cdn-icons-png.flaticon.com/128/9784/9784585.png',
      name: 'Native and cross-platform solutions',
      role: 'With our cross-platform and native development services, you may benefit from the best of both worlds. Our customized solutions ensure the best possible user experience and business success, regardless of your preference for platform-specific performance or wider reach.',
      ratingNumber: 'Learn more',
    },
    {
      id: '7',
      avatarUrl: 'https://cdn-icons-png.flaticon.com/128/2792/2792279.png',
      name: 'Second platform app development',
      role: 'Our second platform development services might help your app reach a wider audience. By utilizing pre-existing codebases, we can quickly and effectively translate your software to new platforms, expanding your user base and opening up new business opportunities all the while preserving accuracy and quality.',
      ratingNumber: 'Learn more',
    },
    {
      id: '8',
      avatarUrl: 'https://cdn-icons-png.flaticon.com/128/13619/13619296.png',
      name: 'UI/UX Design',
      role: 'Enrich user experiences by utilizing our services for UI/UX design. Our interfaces are designed with a combination of creativity and utility to capture and engage users. To guarantee smooth interactions and deep relationships with your audience, we put user-centric design first from wireframing through prototype.',
      ratingNumber: 'Learn more',
    },
    {
      id: '9',
      avatarUrl: 'https://cdn-icons-png.flaticon.com/128/13619/13619296.png',
      name: 'Consulting & Prototyping',
      role: 'Use our consulting and prototyping services to navigate difficult obstacles and validate concepts. Before making additional development investments, our skilled team helps you visualize concepts, get feedback, and make well-informed decisions by creating interactive prototypes and offering strategic assistance.',
      ratingNumber: 'Learn more',
    },
    {
      id: '10',
      avatarUrl: 'https://cdn-icons-png.flaticon.com/128/13619/13619296.png',
      name: 'Automated QA & Testing',
      role: 'With our automated QA and testing services, you can guarantee faultless performance and dependability. We undertake thorough testing using state-of-the-art tools and processes, discovering and resolving issues quickly to deliver high-quality, bug-free software solutions on schedule and within budget.',
      ratingNumber: 'Learn more',
    },
    {
      id: '11',
      avatarUrl: 'https://cdn-icons-png.flaticon.com/128/13619/13619296.png',
      name: 'Power management, notification & geofencing',
      role: 'Using our power management, notification, and geofencing technologies, you can maximize energy utilization and improve user engagement. Your mobile applications will run flawlessly and provide a richer user experience thanks to the effective algorithms we design for battery consumption, tailored notifications, and location-based triggers.',
      ratingNumber: 'Learn more',
    },
    {
      id: '12',
      avatarUrl: 'https://cdn-icons-png.flaticon.com/128/13619/13619296.png',
      name: 'Embedded Android Development and Customization',
      role: 'Utilizing our Android development and modification services, you can unleash the power of embedded systems. In order to precisely and effectively satisfy your unique hardware and software needs, we specialize in customizing Android solutions for embedded devices, optimizing performance, and integrating bespoke features.',
      ratingNumber: 'Learn more',
    },
    {
      id: '13',
      avatarUrl: 'https://cdn-icons-png.flaticon.com/128/13619/13619296.png',
      name: 'Maintenance & Post Warranty Support',
      role: 'Count on our thorough maintenance and post-warranty support services to extend the lifespan and dependability of your software solutions. With the goal of minimizing downtime and optimizing productivity, our committed team offers prompt updates, troubleshooting, and continuous support to resolve any problems and maintain your systems.',
      ratingNumber: 'Learn more',
    },
  ];
  return (
    <>
      <Header />
      <TruHero />
      <Tsection2 />
      <Tsection1 />
      <Container>
        <Typography variant="h2" sx={{ textAlign: 'center' }}>
          TrueREAD Features
        </Typography>
      </Container>
      <TruFeau />
      {/* <CareerOurClients brands={_brandsColor} /> */}
      <TruSol />
      <TruFaqs />
      <MarketingLandingFreeSEO />
      <Footer />
    </>
  );
}
