import Header from 'src/layouts/main/header';
import Footer from 'src/layouts/main/footer';
import { _brandsColor, _testimonials } from 'src/_mock';

import CareerOurClients from 'src/sections/_career/career-our-clients';
import MarketingFeaturedPosts from 'src/sections/blog/marketing/marketing-featured-posts';
import MarketingServicesHero from 'src/sections/_marketing/services/marketing-services-hero';
import MarketingLandingFreeSEO from 'src/sections/_marketing/landing/marketing-landing-free-seo';

import Cards2 from '../ServiceComponents/Cards2';
import MainServices from '../ServiceComponents/MainServies';
import SoftwareFaqs from '../ServiceComponents/SoftwareFaqs';
import HomeTestimonial from '../HomeComponents/HomeTestimonial';

export default function ServiceView() {
  const casePosts = [
    {
      id: 1,
      title: ' Financial Forecasting for Investment Firm ',
      description:
        "Our team created a unique ERP solution that integrated supply chain, HR, and finance onto a single platform, all specific to the client's particular company requirements. We achieved smooth data migration and integration with current systems while minimizing interruption to continuing business activities by utilizing cutting-edge technologies and industry best practices.",
      coverUrl: 'https://www.optimussbr.com/wp-content/uploads/2012/03/article_erp.png',
    },
    {
      id: 2,
      title: 'Medical Imaging Enhancement for Healthcare Provider',
      description:
        "Leading a full digital transformation project, our team created unique software to boost consumer engagement, optimize inventory management, and strengthen the client's eCommerce platform. By utilizing agile processes and cloud-based technologies, we were able to guarantee quick deployment and ongoing iteration to satisfy changing business requirements.",
      coverUrl:
        'https://m.economictimes.com/thumb/msid-101012780,width-1200,height-900,resizemode-4,imgsize-86940/istock-1401155021.jpg',
    },
    {
      id: 2,
      title: ' Virtual Try-On Feature for Fashion Retailer',
      description:
        "In accordance with the client's unique sales procedures and customer engagement tactics, our team developed a bespoke CRM solution. We developed a user-friendly interface that is available across devices by utilizing cloud-based technology and mobile capabilities. This allowed sales teams to effectively track leads, manage accounts, and cultivate client connections.",
      coverUrl: 'https://craftware.com/wp-content/uploads/2019/06/shutterstock_1006825810.jpg',
    },
  ];
  return (
    <>
      <Header />
      <br />
      <br />
      <br />
      {/* <S1 /> */}
      <MarketingServicesHero />
      <CareerOurClients brands={_brandsColor} />
      {/* <MarketingServices /> */}

      {/* <S2 /> */}
      <MainServices />
      <Cards2 />
      <MarketingFeaturedPosts posts={casePosts} />

      {/* <MarketingServicesBenefits /> */}
      {/* <S3 /> */}
      {/* <Sec9 /> */}
      <SoftwareFaqs />
      {/* <CareerTestimonial testimonials={_testimonials} /> */}
      <HomeTestimonial testimonials={_testimonials} />
      {/* <Sec10 /> */}
      <MarketingLandingFreeSEO />
      {/* <ContactForm /> */}

      <Footer />
    </>
  );
}
