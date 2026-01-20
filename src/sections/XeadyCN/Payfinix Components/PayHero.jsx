import React from 'react';
import PropTypes from 'prop-types'; // Import PropTypes
import { Carousel } from 'react-responsive-carousel';
import 'react-responsive-carousel/lib/styles/carousel.min.css';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Grid from '@mui/material/Unstable_Grid2';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import { alpha, useTheme } from '@mui/material/styles'; // Import carousel styles
import { useResponsive } from 'src/hooks/use-responsive';

import { bgGradient } from 'src/theme/css';
import I1 from 'src/assets/data/Images2/IG11.jpg';
import I2 from 'src/assets/data/Images2/IG22.jpg';
import I3 from 'src/assets/data/Images2/IG33.jpg';

// PayHero Component
function PayHero({ title, description, imgSrc }) {
  const theme = useTheme();
  const mdUp = useResponsive('up', 'md');

  return (
    <Box
      sx={{
        ...bgGradient({
          color: alpha(theme.palette.grey[900], 0.8),
          imgUrl: '/assets/background/overlay_2.jpg',
        }),
        py: { xs: 15, md: 20 },
        pt: 15,
        overflow: 'hidden',
        alignItems: 'flex-start', // Align items to the start
        justifyContent: 'center',
        display: { md: 'flex' },
        minHeight: { md: '100vh' },
        marginTop: '4rem',
      }}
    >
      <Container>
        <Grid container spacing={7}>
          <Grid xs={12} md={6} lg={7}>
            <Stack spacing={3} sx={{ textAlign: 'left' }}>
              {' '}
              {/* Align text to the left */}
              <Typography variant="h2" sx={{ color: '#fff' }}>
                {title}
              </Typography>
              <Typography sx={{ color: 'text.secondary', fontSize: '17px' }}>
                {description}
              </Typography>
            </Stack>
          </Grid>
          {mdUp && (
            <Grid xs={12} md={3} lg={5}>
              <img
                src={imgSrc}
                alt="Hero"
                style={{ width: '100%', height: 'auto', marginTop: '-3.5rem' }}
              />
            </Grid>
          )}
        </Grid>
      </Container>
    </Box>
  );
}

// Define prop types for PayHero
PayHero.propTypes = {
  title: PropTypes.string.isRequired,
  description: PropTypes.string.isRequired,
  imgSrc: PropTypes.string.isRequired,
};

// HeroCarousel Component
export default function HeroCarousel() {
  const heroData = [
    {
      title: 'Pioneering Innovative Fintech Solutions',
      description:
        'Payfinix provides an extensive range of digital and financial services through a network of local retailers, enhancing access to essential services for underserved populations, especially in rural and semi-urban areas. ',
      imgSrc: I1,
    },
    {
      title: 'Transforming Digital Access with Cutting-Edge Solutions',
      description:
        'Payfinix is at the forefront of digital transformation, offering an array of advanced financial and technological services through a robust network of local partners. By leveraging innovative technologies, Payfinix ensures that users in remote and underserved regions have seamless access to digital payments, banking services, and essential utilities, thus bridging the gap between urban and rural digital experiences.',
      imgSrc: I2,
    },
    {
      title: 'Empowering Communities with Comprehensive Financial Tools',
      description:
        ' Payfinix empowers communities by providing a comprehensive suite of financial tools and services tailored to meet diverse needs. From facilitating easy mobile recharges to offering accessible micro-loans and insurance, Payfinix expansive network of local agents helps to deliver vital services to those in need, fostering financial inclusion and economic growth in both rural and semi-urban areas.',
      imgSrc: I3,
    },
  ];

  return (
    <Carousel
      infiniteLoop
      autoPlay
      swipeable
      showArrows={false} // Remove side buttons
      showStatus={false} // Remove "1 of 3" text
    >
      {heroData.map((hero, index) => (
        <PayHero
          key={index}
          title={hero.title}
          description={hero.description}
          imgSrc={hero.imgSrc}
        />
      ))}
    </Carousel>
  );
}
