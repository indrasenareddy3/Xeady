import { useRef } from 'react';
import PropTypes from 'prop-types';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import { alpha, useTheme } from '@mui/material/styles';

import Cover2 from 'src/assets/data/Images2/About_2.webp';
import Cover3 from 'src/assets/data/Images2/About_3.webp';
import Cover1 from 'src/assets/data/Images2/About_11.webp';

import Image from 'src/components/image';
import Carousel, { useCarousel } from 'src/components/carousel';

// ----------------------------------------------------------------------

const images = [Cover1, Cover2, Cover3];

export default function TravelLandingHero() {
  const carouselRef = useRef(null);

  // Carousel configuration with autoplay and updated dots positioning
  const carouselSettings = useCarousel({
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    draggable: true,
    adaptiveHeight: true,
    infinite: true,
    autoplay: true,
    autoplaySpeed: 2000,
    dots: true, // Enable dots for the carousel
    appendDots: (dots) => (
      <Box
        sx={{
          position: 'absolute',
          bottom: 24, // Adjust the distance from the bottom of the image
          width: '100%',
          display: 'flex',
          justifyContent: 'center',
        }}
      >
        {dots}
      </Box>
    ),
    customPaging: (i) => (
      <Box
        sx={{
          width: 10,
          height: 10,
          bgcolor: 'white',
          borderRadius: '50%',
          display: 'inline-block',
          margin: '0 4px',
        }}
      />
    ),
  });

  return (
    <Box sx={{ minHeight: '100vh', position: 'relative' }}>
      <Carousel {...carouselSettings.carouselSettings} ref={carouselRef}>
        {images.map((image, index) => (
          <CarouselItem key={index} image={image} />
        ))}
      </Carousel>
    </Box>
  );
}

// ----------------------------------------------------------------------

function CarouselItem({ image }) {
  const theme = useTheme();

  const renderOverlay = (
    <Box
      sx={{
        backgroundColor: alpha(theme.palette.common.black, 0.24),
        top: 0,
        left: 0,
        zIndex: 8,
        width: 1,
        height: 1,
        position: 'absolute',
      }}
    />
  );

  return (
    <Box
      sx={{
        display: 'flex',
        textAlign: 'center',
        alignItems: 'center',
        position: 'relative',
        color: 'common.white',
        justifyContent: 'center',
      }}
    >
      <Stack
        alignItems="center"
        sx={{
          zIndex: 9,
          py: { xs: 20, md: 0 },
          position: { md: 'absolute' },
        }}
      >
        {/* <Typography variant="h1" sx={{ maxWidth: 480 }}>
          About Us
        </Typography> */}
      </Stack>

      <Box
        sx={{
          width: 1,
          height: 1,
          position: {
            xs: 'absolute',
            md: 'relative',
          },
        }}
      >
        {renderOverlay}

        <Image
          alt="hero"
          src={image}
          sx={{
            width: 1,
            height: { xs: 1, md: '100vh' },
          }}
        />
      </Box>
    </Box>
  );
}

CarouselItem.propTypes = {
  image: PropTypes.string.isRequired,
};
