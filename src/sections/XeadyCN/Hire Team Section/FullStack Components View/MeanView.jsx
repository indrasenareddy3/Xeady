import { Stack, Container, Typography } from '@mui/material';

import {_testimonials} from 'src/_mock';
import Header from 'src/layouts/main/header';
import Footer from 'src/layouts/main/footer';
import ME1 from 'src/assets/data/Images2/Bot.jpg';
import ME2 from 'src/assets/data/Images2/ME2.jpg';
import ME3 from 'src/assets/data/Images2/ME3.jpg';

import MarketingFeaturedPosts from 'src/sections/blog/marketing/marketing-featured-posts';
import MarketingTestimonial from 'src/sections/_marketing/testimonial/marketing-testimonial';
import MarketingLandingFreeSEO from 'src/sections/_marketing/landing/marketing-landing-free-seo';

import MeanFaqs from './MeanFaqs';
import WhyRe from '../../Retail Components/WhyRe';
import MeanHero from '../FullStack Components/MeanHero';
import MeanStack from '../FullStack Components/MeanStack';
import WebServices from '../../Web Components/WebServices';

export default function MeanView() {
  const phpposts = [
    {
      id: 1,
      title: 'Real-time Chat Application Development',
      description:
        'A feature-rich chat application was developed by the client by employing committed MEAN Stack developers with experience in Angular and Node.js. The group added user login and authorization capabilities, streamlined the backend architecture for scalability, and deployed websockets for real-time communications.',
      coverUrl: ME1,
    },
    {
      id: 2,
      title: 'E-commerce Platform Revamp',
      description:
        'The customer effectively redesigned their e-commerce website by recruiting committed MEAN Stack developers with experience in Angular, Node.js, Express.js, and MongoDB. To improve the shopping experience, the team overhauled the user interface, developed server-side caching, and optimized database queries.',
      coverUrl: ME2,
    },
    {
      id: 3,
      title: 'Project Management Dashboard',
      description:
        'The customer created an extensive project management dashboard by employing committed MEAN Stack developers with Angular and MongoDB knowledge. The group integrated third-party APIs for data synchronization, provided interactive data visualization capabilities, and guaranteed data security and privacy.',
      coverUrl: ME3,
    },
  ];

  const MeanServe = [
    {
      id: '1',
      avatarUrl: 'https://cdn-icons-png.flaticon.com/128/6528/6528199.png',
      name: 'MEAN Full-stack Web Development',
      role: 'Creating dynamic web applications with Node.js, Angular, Express.js, and MongoDB. skilled at backend to frontend interface, real-time functionality, scalable solutions for seamless user experiences, and RESTful APIs',
      ratingNumber: 'Learn more',
    },
    {
      id: '2',
      avatarUrl: 'https://cdn-icons-png.flaticon.com/128/3159/3159310.png',
      name: 'Migration & Porting to MEAN Stack',
      role: 'Specializing in the painless transfer and MEAN stack porting of current applications. proficiency with frontend reorganization, backend re-engineering, database migration, and guaranteeing peak performance during the changeover.',
      ratingNumber: 'Learn more',
    },
    {
      id: '3',
      avatarUrl: 'https://cdn-icons-png.flaticon.com/128/977/977597.png',
      name: 'MEAN Stack Consultations',
      role: "Providing professional MEAN stack advice based on your project's requirements. Our developers offer knowledgeable advice for optimizing the potential of your online applications, ranging from architecture design to performance enhancement.",
      ratingNumber: 'Learn more',
    },
    {
      id: '4',
      avatarUrl: 'https://cdn-icons-png.flaticon.com/128/11987/11987373.png',
      name: 'MEAN Stack eCommerce Solutions',
      role: "Providing state-of-the-art eCommerce solutions with MEAN stack support. Integrate Express.js, Angular, Node.js, and MongoDB seamlessly to create feature-rich, scalable, and safe online stores that are suited to your customers' demands and company objectives.",
      ratingNumber: 'Learn more',
    },
    {
      id: '5',
      avatarUrl: 'https://cdn-icons-png.flaticon.com/128/9784/9784585.png',
      name: 'API Development & Integration',
      role: 'Competent in creating and incorporating reliable APIs into the MEAN stack. utilizing Node.js, Express.js, Angular, and MongoDB to develop scalable, secure backend solutions that enable smooth application communication',
      ratingNumber: 'Learn more',
    },
    {
      id: '6',
      avatarUrl: 'https://cdn-icons-png.flaticon.com/128/2792/2792279.png',
      name: 'MEAN Testing / Support / Maintenance',
      role: 'Capable of offering thorough testing, maintenance, and support services for applications running on the MEAN stack. supplying fast technical support, upgrades, and ongoing monitoring to guarantee dependability, security, and peak performance.',
      ratingNumber: 'Learn more',
    },
  ];

  return (
    <>
      <Header />
      <MeanHero />
      {/* <CareerOurClients brands={_brandsColor} /> */}
      <MeanStack />
      <Stack sx={{ textAlign: 'center' }} spacing={2}>
        <Typography variant="h2">Our MEAN Stack Developer&apos;s Expertise</Typography>
      </Stack>
      <br />
      <WebServices teachers={MeanServe} />
      <br />
      <br />
      {/* <Price plans={_pricingMarketing2} /><br /><br /> */}
      <Container>
        <Typography variant="h2" sx={{ marginBottom: '5rem', textAlign: 'center' }}>
          Why Hire Dedicated MEAN Stack Developers from Us
        </Typography>
      </Container>
      <WhyRe />
      <MarketingFeaturedPosts posts={phpposts} />
      <MeanFaqs />
      <MarketingTestimonial testimonials={_testimonials} />
      <MarketingLandingFreeSEO />

      <Footer />
    </>
  );
}
