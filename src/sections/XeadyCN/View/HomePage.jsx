import Header from 'src/layouts/main/header';
import Footer from 'src/layouts/main/footer';
import {
  _testimonials,
} from 'src/_mock';
import H1 from 'src/assets/data/Images2/H1.jpg';
import H4 from 'src/assets/data/Images2/H4.jpg';
import H3 from 'src/assets/data/Images2/H3.jpg';
import H2 from 'src/assets/data/Images2/H2.jpg';

import ElearningOurClients from 'src/sections/_elearning/elearning-our-clients';
import MarketingLandingHero from 'src/sections/_marketing/landing/marketing-landing-hero';
import MarketingTestimonial from 'src/sections/_marketing/testimonial/marketing-testimonial';
import MarketingLandingFreeSEO from 'src/sections/_marketing/landing/marketing-landing-free-seo';
import EcommerceLandingCategories from 'src/sections/_ecommerce/landing/ecommerce-landing-categories';
import ElearningCourseDetailsTeachersInfo from 'src/sections/_elearning/details/elearning-course-details-teachers-info';

import HomeFaqs from './HomeFaqs';
import SignUp from '../HomeComponents/SignUp';
import KeyProduct from '../HomeComponents/KeyProduct';

// import MarketingPosts from "src/sections/blog/marketing/marketing-posts";
// import ElearningLatestPosts from "src/sections/blog/elearning/elearning-latest-posts";
// import MarketingLatestPosts from "src/sections/blog/marketing/marketing-latest-posts";

export default function HomePage() {
  const teach = [
    {
      id: '1',
      avatarUrl: 'https://cdn-icons-png.flaticon.com/128/4368/4368389.png',
      name: 'Software Development',
      role: 'Enhance your online presence and streamline operations of your organization with our custom software solutions. We deliver innovative and efficient software products and solutions, from concept to implementation.',
      ratingNumber2: 'LEARN MORE',
    },
    {
      id: '10',
      avatarUrl: 'https://cdn-icons-png.flaticon.com/128/10492/10492966.png',
      name: 'Quality Assurance and Testing',
      role: 'Deliver flawless digital experiences with our meticulous software testing and quality assurance services. We ensure peak performance and user satisfaction through thorough testing of every aspect of your software.',
      ratingNumber10: 'LEARN MORE',
    },
    {
      id: '3',
      avatarUrl: 'https://cdn-icons-png.flaticon.com/128/5266/5266248.png',
      name: 'DevOps & Cloud',
      role: 'Increase your efficiency and innovation with our seamless DevOps practices. We integrate development and operations in your organization for a faster software delivery pipeline.',
      ratingNumber3: 'LEARN MORE',
    },
    {
      id: '4',
      avatarUrl: 'https://cdn-icons-png.flaticon.com/128/7075/7075369.png',
      name: 'Mobile App Development',
      role: "Transform your ideas into dynamic mobile experiences. Our mobile app development expertise fosters creativity and user interaction, putting your brand in the palm of your users' hands.",
      ratingNumber4: 'LEARN MORE',
    },
    {
      id: '5',
      avatarUrl: 'https://cdn-icons-png.flaticon.com/128/7440/7440452.png',
      name: 'Digital Transformation',
      role: 'Lead your company into the digital age with our comprehensive digital transformation services. We guide you on a journey of creativity, efficiency, and growth, from strategy to execution.',
      ratingNumber5: 'LEARN MORE',
    },
    {
      id: '6',
      avatarUrl: 'https://cdn-icons-png.flaticon.com/128/3875/3875810.png',
      name: 'Product Engineering',
      role: 'We design and engineer groundbreaking solutions and software products that transform digital industries and empower businesses to thrive in the growing digital age.',
      ratingNumber6: 'LEARN MORE',
    },
    {
      id: '8',
      avatarUrl: 'https://cdn-icons-png.flaticon.com/128/8448/8448908.png',
      name: 'UI & UX Design',
      role: 'Create unforgettable user experiences with our award-winning UI/UX design services. We combine creativity and usability to craft interfaces that engage and delight users across all digital platforms.',
      ratingNumber8: 'LEARN MORE',
    },
    {
      id: '1',
      avatarUrl: 'https://cdn-icons-png.flaticon.com/128/8414/8414307.png',
      name: 'Web Development',
      role: 'Bring your online vision to life with our skilled and experienced web developers who can craft eye-catching, user-friendly, and responsive websites that drive results.',
      ratingNumber1: 'LEARN MORE',
    },
  ];

  const mrketingposts = [
    {
      id: 1,
      title: 'Salesforce Implementation',
      description:
        'A multinational manufacturer, Corporation, used Salesforce to automate workflows, standardize sales procedures, centralize customer data, and offer real-time analytics. Customizing Salesforce to satisfy particular needs, integrating it with current systems, offering thorough training, transferring old data, and utilizing its reporting and analytics features were all part of the solution. As a result of this implementation, the Corporation saw growth, scalability, better customer relationships, increased sales effectiveness, and enhanced cooperation.',
      coverUrl: H1,
    },
    {
      id: 2,
      title: 'Microsoft Azure Migration',
      description:
        'The technology services company moved its workloads and applications to Microsoft Azure in order to increase security, boost scalability, and modernize its IT infrastructure. The solution included planning and evaluation, migration strategy, security and compliance, optimization, as well as support and training. DEF Corporation experienced cost savings, increased security, higher performance, scalability, and agility as a result of this installation.',
      coverUrl: H2,
    },
    {
      id: 3,
      title: 'Adobe Creative Cloud Implementation',
      description:
        'The media production company Studio adopted Adobe Creative Cloud in order to solve issues with delayed production processes and out-of-date software tools. Using Adobe Creative Cloud software like Photoshop and Premiere Pro, training staff members thoroughly, integrating with project management systems, modifying workflows, and transferring current projects were all part of the solution. This implementation gave GHI Studios a competitive edge in the media sector as well as higher productivity, better teamwork, improved quality, and innovation. It also saved money.',
      coverUrl: H3,
    },
    {
      id: 4,
      title: 'Atlassian Jira Implementation',
      description:
        "Software development firm Tech company used Atlassian Jira to solve issues with development team coordination and project management. Jira was customized to meet project management procedures; it was integrated with development tools; extensive training was given; automation was put in place; and reporting and analytics capabilities were utilized. For LMN Tech's software development projects, this deployment resulted in higher efficiency, scalability, improved cooperation, and easier tracking of issues.",
      coverUrl: H4,
    },
  ];

  const CategoryHot1 = [
    {
      id: '1',
      icon: 'https://cdn-icons-png.flaticon.com/128/2542/2542041.png',
      name: '2012',
      totalJobs: 'Established',
    },
    {
      id: '2',
      icon: 'https://cdn-icons-png.flaticon.com/128/2476/2476725.png',
      name: '750+',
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
      icon: 'https://cdn-icons-png.flaticon.com/128/10150/10150345.png',
      name: 'TOP 1%',
      totalJobs: 'Developers in India',
    },
    {
      id: '6',
      icon: 'https://cdn-icons-png.flaticon.com/128/3135/3135763.png',
      name: 'Certifications',
      totalJobs: 'ISO 9001:2008, ISO 27001:2013',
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
  const CardPosts = [
    {
      id: '1',
      coverUrl:
        'data:image/png;base64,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',
      title: '12 Best Practices to Secure your API in the AWS CLoud',
      description:
        'Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor.',
    },
    {
      id: '2',
      title: 'A Step-by-Step Guide to Build a Headless Wordpress Website with React',
      description:
        'Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor.',
    },
    {
      id: '3',
      title: 'Building A Serverless API with AWS API Gateway and Lambda',
      description:
        'Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor.',
    },
  ];

  return (
    <>
      <Header />
      {/* <Section1 /> */}
      <MarketingLandingHero />
      {/* <CareerOurClients brands={_brandsColor} /> */}
      <KeyProduct />
      <SignUp />
      <ElearningCourseDetailsTeachersInfo teachers={teach} />
      {/* <MarketingLandingServices /> */}
      {/* <Section3 /> */}
      <EcommerceLandingCategories />
      {/* <Section5 /> */}
      {/* <Section6 /> */}
      {/* <MarketingFeaturedPosts posts={mrketingposts} /> */}
      {/* <Sec7 /> */}
      {/* <Sec8 /> */}
      {/* <Sec9 /> */}
      {/* <CategoryHotNew categories={CategoryHot1} /> */}
      {/* <Container style={{ textAlign: "center", marginTop: "-2rem" }}>
                <Button variant="contained" color="inherit" size="large" href='/HomeLanding/Contact'>
                    BOOK A CALL
                </Button>
            </Container> */}
      <ElearningOurClients />
      <HomeFaqs />
      <MarketingTestimonial testimonials={_testimonials} />
      {/* <MarketingLatestPosts posts={_marketingPosts} /> */}

      <MarketingLandingFreeSEO />
      {/* <TravelContactInfo /> */}
      {/* <ElearningLatestPosts posts={CardPosts} /> */}

      <Footer />
    </>
  );
}
