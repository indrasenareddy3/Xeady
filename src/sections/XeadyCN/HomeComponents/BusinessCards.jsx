import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import { Link } from 'react-router-dom';
import 'slick-carousel/slick/slick-theme.css';
import React, { useRef, useState } from 'react';

import { Box, Card, Stack, Container, Typography, CardContent } from '@mui/material';

import Pic1 from 'src/assets/logo/Pic1.png';
import Pic2 from 'src/assets/logo/Pic2.png';
import Pic3 from 'src/assets/logo/Pic3.png';
import Pic4 from 'src/assets/logo/Pic4.png';
import Pic5 from 'src/assets/logo/Pic5.png';
import Pic6 from 'src/assets/logo/Pic6.png';

const TABS = ['NexhAI', 'Xeady', 'Crux', 'Payfinix', 'Utinix', 'Sujana'];

const content = {
  NexhAI: {
    text1:
      'Unlock the Future of Business with NEXH AI: Cutting-Edge AI Solutions for Growth and Innovation',
    body1:
      'NexhAI is an innovative offering designed to empower businesses with cutting-edge artificial intelligence solutions. Tailored for organizations looking to integrate AI into their operations, NEXH AI delivers advanced algorithms and machine learning models that drive automation, enhance decision-making, and optimize business processes. From predictive analytics to natural language processing, NEXH AI harnesses the power of data to unlock new efficiencies and provide actionable insights. Whether it is transforming customer experiences, streamlining operations, or uncovering new opportunities for growth, NEXH AI offers scalable, AI-driven solutions that cater to diverse industries and business needs. With a focus on customization, NEXH AI ensures that businesses can adapt and thrive in the age of AI-driven innovation.',
    image: '/images/windows.png', // Replace with your image path
  },
  Xeady: {
    text1:
      'Empower Your Development with Xeady: Agile Resource Hiring and Rapid Mobile App Solutions',
    body1:
      'Xeady is an agile platform designed to support software development companies by offering the ability to hire resources dynamically at any point during the Software Development Life Cycle (SDLC) for a customized duration. It also provides cost-effective, rapid mobile app development solutions, ensuring flexibility and efficiency for businesses in meeting their project needs.',
    image: '/images/windows.png', // Replace with your image path
  },
  Crux: {
    text1: 'Crux: Comprehensive Mobile Device Management with Crux UEM',
    body1:
      'Crux leverages Google’s Enterprise Mobility Management (EMM) API to deliver a comprehensive solution for managing mobile devices, featuring fully managed device capabilities, work profile segregation, and kiosk mode functionalities. By using the EMM API, Crux provides organizations with centralized control over device security, application deployment, and configuration, ensuring consistent policy enforcement and protection. The work profile feature enables a secure separation of corporate and personal data on the same device, while kiosk mode locks devices to specific applications or functions, making them ideal for public-facing or task-specific use. This integration ensures a versatile, secure, and efficient management solution tailored to diverse business needs.',
    image: '/images/windows.png', // Replace with your image path
  },
  Payfinix: {
    text1:
      'Payfinix: The Ultimate Fintech Suite for Seamless Transactions and Financial Management',
    body1:
      'Payfinix is an all-encompassing fintech suite that delivers a seamless financial ecosystem with a diverse range of services. It features smart wallets for convenient digital transactions, a robust payment gateway for secure online payments, and integrated bank APIs to streamline banking operations. Additionally, Payfinix offers kiosk payouts, providing a versatile solution for businesses to handle disbursements effortlessly. With support for trending payment channels like UPI, Payfinix enables both individuals and businesses to manage their financial activities efficiently in a fast-evolving digital economy, making it a go-to solution for modern fintech needs.',
    image: '/images/windows.png', // Replace with your image path
    link: '/Payfinix',
  },
  Utinix: {
    text1:
      'Utinix: Revolutionizing Utility Management with Advanced AI-Driven Revenue and Analytics Solutions',
    body1:
      'Utinix is a comprehensive suite tailored for utility companies, offering advanced revenue management and data analytics solutions. As the future of AI-driven business intelligence, Utinix empowers utilities to enhance their revenue streams and make data-informed decisions to optimize their operations.',
    image: '/images/windows.png', // Replace with your image path
    link: '/Utinix',
  },
  Sujana: {
    text1:
      'Sujana: Comprehensive Technology-Driven Staffing and Outsourcing Solutions for IT Excellence',
    body1:
      'Sujana offers a wide range of technology-driven staffing and managed outsourcing services specifically designed for IT-enabled businesses. Our expertise lies in providing scalable solutions that meet the dynamic needs of the modern IT landscape. From sourcing skilled professionals to delivering end-to-end managed services, Sujana helps businesses optimize their operations, streamline processes, and achieve cost efficiency, all while ensuring high-quality delivery and reliable support across various IT verticals. This allows companies to focus on core competencies while Sujana handles their staffing and service needs with precision and expertise.',
    image: '/images/windows.png', // Replace with your image path
    link: '/Sujana',
  },
};
const images = {
  NexhAI: Pic1,
  Xeady: Pic2,
  Crux: Pic3,
  Payfinix: Pic4,
  Utinix: Pic5,
  Sujana: Pic6,
};

export default function BusinessCards() {
  const sliderRef = useRef(null);
  const [selectedTab, setSelectedTab] = useState(0);

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    adaptiveHeight: true,
  };

  const handleClick = (index) => {
    setSelectedTab(index);
    if (sliderRef.current) {
      sliderRef.current.slickGoTo(index);
    }
  };

  const renderImage = (category) => (
    <img
      src={images[category]}
      alt={`${category} icon`}
      style={{ width: '50px', height: '50px', marginBottom: '8px' }}
    />
  );

  return (
    <Container style={{ marginTop: '-2rem' }}>
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'center', // Center the tabs container
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: { xs: '10px', sm: '15px', md: '20px' }, // Responsive gap
          mb: 4,
        }}
      >
        {TABS.map((category, index) => (
          <Box
            key={category}
            onClick={() => handleClick(index)}
            sx={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              padding: { xs: '12px', sm: '16px', md: '20px' }, // Responsive padding
              cursor: 'pointer',
              backgroundColor: selectedTab === index ? '#ECECEC' : 'transparent',
              borderRadius: '8px',
              textAlign: 'center',
              minWidth: { xs: '60px', sm: '80px', md: '100px' }, // Adjust min-width for responsiveness
              flexShrink: 0, // Prevent shrinking
            }}
          >
            {renderImage(category)}
            <Typography
              variant="h6"
              sx={{
                fontSize: { xs: '12px', sm: '14px', md: '16px' },
                whiteSpace: 'nowrap', // Prevent text wrapping
              }}
            >
              {category}
            </Typography>
          </Box>
        ))}
      </Box>

      <Stack direction="column" spacing={4}>
        <Slider {...settings} ref={sliderRef}>
          {TABS.map((category, index) => (
            <Card
              key={index}
              sx={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'flex-start',
                padding: { xs: '3rem', sm: '4rem', md: '5rem' },
                minHeight: '350px',
                justifyContent: 'flex-start',
                backgroundColor: '#ECECEC',
              }}
            >
              <CardContent sx={{ padding: 0, paddingBottom: 0 }}>
                <Stack spacing={3}>
                  <Typography variant="body1" sx={{ fontSize: '18px' }}>
                    <span style={{ fontWeight: 'bold' }}>
                      {content[category].body1.split(' ')[0]}{' '}
                    </span>
                    {content[category].body1.split(' ').slice(1).join(' ')}
                  </Typography>
                  <Link to={content[category].link} style={{ textDecoration: 'none' }}>
                    <Typography variant="contained" color="primary">
                      Learn More
                    </Typography>
                  </Link>
                </Stack>
              </CardContent>
            </Card>
          ))}
        </Slider>
      </Stack>
    </Container>
  );
}
