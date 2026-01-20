import PropTypes from 'prop-types';

import Card from '@mui/material/Card';
import { Avatar } from '@mui/material';
import Stack from '@mui/material/Stack';
import { useTheme } from '@mui/material/styles';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import CardContent from '@mui/material/CardContent';

import BOI from 'src/assets/logo/BOI.png';
import BOB from 'src/assets/logo/BOB.png';
import BOM from 'src/assets/logo/BOM.png';
import CBI from 'src/assets/logo/CBI.png';
import PNB from 'src/assets/logo/PNB.png';
import PND from 'src/assets/logo/PND.png';
import UCO from 'src/assets/logo/UCO.png';
import UBI from 'src/assets/logo/UBI.png';
import RBL from 'src/assets/logo/RBL.png';
import IOB from 'src/assets/logo/IOB.jpeg';
import CSB from 'src/assets/logo/CSB.jpeg';
import INDB from 'src/assets/logo/INDB.jpeg';
import ICICI from 'src/assets/logo/ICICI.png';

import Carousel, { useCarousel } from 'src/components/carousel';

// ----------------------------------------------------------------------

export default function PayfinixClients() {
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
    {
      id: 4,
      image: ICICI,
    },
    {
      id: 6,
      image: BOI,
    },
    {
      id: 9,
      image: BOB,
    },
    { id: 11, image: BOM },
    { id: 12, image: CBI },
    { id: 13, image: INDB },
    { id: 14, image: IOB },
    { id: 15, image: PNB },
    { id: 16, image: PND },
    { id: 17, image: UCO },
    { id: 18, image: UBI },
    { id: 19, image: RBL },
    { id: 20, image: CSB },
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
        <Typography variant="h2">Our Esteemed Partners </Typography>

        <Typography sx={{ color: 'text.secondary' }}>
          Payfinix is proud to collaborate with some of the leading banks in the industry to provide
          our fintech solutions{' '}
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

PayfinixClients.propTypes = {
  brands: PropTypes.array,
};
