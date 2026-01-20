import PropTypes from 'prop-types';

import Card from '@mui/material/Card';
import { Avatar } from '@mui/material';
import Stack from '@mui/material/Stack';
import { useTheme } from '@mui/material/styles';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import CardContent from '@mui/material/CardContent';

import Logo7 from 'src/assets/logo/Logo7.png';
import Logo9 from 'src/assets/logo/Logo9.png';
import Logo19 from 'src/assets/logo/Moto.png';
import Logo11 from 'src/assets/logo/Netflix.png';
import Logo13 from 'src/assets/logo/Spotify.png';
import Logo18 from 'src/assets/logo/Samsung.png';
import Logo21 from 'src/assets/logo/Grofers.png';
import Logo12 from 'src/assets/logo/Facebook.png';

import Carousel, { useCarousel } from 'src/components/carousel';

// ----------------------------------------------------------------------

export default function ElearningOurClients() {
  const theme = useTheme();

  const carousel = useCarousel({
    slidesToShow: 6,
    slidesToScroll: 1,
    autoplay: true,
    speed: 2000,
    autoplaySpeed: 2000,
    cssEase: 'linear',
    responsive: [
      {
        breakpoint: theme.breakpoints.values.md,
        settings: { slidesToShow: 4 },
      },
      {
        breakpoint: theme.breakpoints.values.sm,
        settings: { slidesToShow: 2 },
      },
    ],
  });

  // Array of brand images
  const brands = [
    { id: 4, image: Logo7 },
    { id: 6, image: Logo9 },
    {
      id: 9,
      image:
        'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRG9jAjSfHtrrk-4s84kySRtcHGNO2wGWrc0Q&s',
    },
    { id: 11, image: Logo11 },
    { id: 12, image: Logo12 },
    { id: 13, image: Logo13 },
    { id: 18, image: Logo18 },
    { id: 19, image: Logo19 },
    { id: 21, image: Logo21 },
  ];

  return (
    <Container
      sx={{
        pt: 10,
        pb: { xs: 5, md: 10 },
      }}
    >
      <Stack
        spacing={3}
        sx={{
          textAlign: 'center',
          mb: { xs: 8, md: 10 },
        }}
      >
        <Typography variant="h2">We Work With</Typography>

        <Typography sx={{ color: 'text.secondary' }}>
          Supported by leading firms internationally{' '}
        </Typography>
      </Stack>

      <Carousel {...carousel.carouselSettings}>
        {brands.map((brand) => (
          <Card
            key={brand.id}
            sx={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              width: 120, // Adjust width if needed
              height: 90, // Adjust height if needed
              marginX: 2, // Increased horizontal spacing between cards
              marginY: 1, // Vertical spacing (optional)
              boxShadow: 2,
              border: '1px solid',
              borderColor: 'grey.300',
              borderRadius: 2,
            }}
          >
            <CardContent sx={{ display: 'flex', justifyContent: 'center' }}>
              <Avatar
                variant="square"
                src={brand.image}
                sx={{
                  width: 110,
                  height: 50,
                  bgcolor: 'transparent',
                  objectFit: 'contain',
                }}
              />
            </CardContent>
          </Card>
        ))}
      </Carousel>
    </Container>
  );
}

ElearningOurClients.propTypes = {
  brands: PropTypes.array,
};
