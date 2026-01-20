// import Link from '@mui/material/Link';
// import Stack from '@mui/material/Stack';
// import Divider from '@mui/material/Divider';
import { Stack } from '@mui/material';
import { styled } from '@mui/material/styles';
import Grid from '@mui/material/Unstable_Grid2';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';

import Iconify from 'src/components/iconify';

import MapMarkersPopups from 'src/sections/XeadyCN/MapView/map-markers-popups';
// import Iconify from 'src/components/iconify';

// ----------------------------------------------------------------------

// const countries = [
//   {
//     timezones: ['America/Aruba'],
//     latlng: [12.5, -69.96666666],
//     name: 'Aruba',
//     country_code: 'AW',
//     capital: 'Oranjestad',
//     photoUrl:
//       'https://img.freepik.com/free-photo/cloud-computing-banner-background-smart-city_53876-108504.jpg?t=st=1718950399~exp=1718953999~hmac=0898184437d8c9504bb5b7bb93e76b642803d5fa8240666502d4d8efacf82b0c&w=996',
//   },
// ];

// const THEMES = {
//   streets: 'mapbox://styles/mapbox/streets-v11',
//   outdoors: 'mapbox://styles/mapbox/outdoors-v11',
//   light: 'mapbox://styles/mapbox/light-v10',
//   dark: 'mapbox://styles/mapbox/dark-v10',
//   satellite: 'mapbox://styles/mapbox/satellite-streets-v12',
//   satelliteStreets: 'mapbox://styles/mapbox/satellite-streets-v11',
// };

// const baseSettings = {
//   mapboxAccessToken:
//     'pk.eyJ1Ijoia3VtYXJzYW5qZWV2ZHV0dCIsImEiOiJjbGQ4aTJjYjgwcDIzM3FwYjU0a3ZvaTk5In0.mPZrYwIN2FKvpG3H97EPZg',
//   minZoom: 1,
// };

const StyledMapContainer = styled('div')(({ theme }) => ({
  zIndex: 0,
  height: 500,
  overflow: 'hidden',
  position: 'relative',
  borderRadius: theme.shape.borderRadius,
  '& .mapboxgl-ctrl-logo, .mapboxgl-ctrl-bottom-right': {
    display: 'none',
  },
}));

export default function ElearningContactInfo() {
  return (
    <Container
      sx={{
        pt: { xs: 5, md: 5 },
        pb: { xs: 10, md: 15 },
      }}
    >
      <Grid container spacing={3} justifyContent={{ md: 'space-between' }}>
        <Grid xs={12} md={6} lg={4}>
          <Typography
            variant="h2"
            sx={{
              mb: 5,
              textAlign: { xs: 'center', md: 'left' },
            }}
          >
            Our Location
          </Typography>

          <Stack spacing={5}>
            <Stack>
              <Grid container>
                <Grid xs={12} md={12} lg={1}>
                  <Iconify icon="mdi:location" sx={{ color: '#d74f37' }} width={28} />
                </Grid>
                <Grid xs={12} md={12} lg={11}>
                  <Typography variant="h5">USA</Typography>

                  <Typography>
                    <Grid container spacing={1}>
                      <Grid xs={12} md={12} lg={12}>
                        <Stack>
                          <Typography variant="h6">Las Vegas</Typography>
                          <Typography variant="body">
                            Xeady Technology inc, 304 S.Jones Blvd, #4449, Las Vegas, NV 89107.
                          </Typography>
                        </Stack>
                      </Grid>
                    </Grid>
                  </Typography>
                </Grid>
              </Grid>
            </Stack>
          </Stack>
        </Grid>

        <Grid xs={12} md={6} lg={7}>
          <StyledMapContainer>
            <MapMarkersPopups />
          </StyledMapContainer>{' '}
        </Grid>
      </Grid>
    </Container>
  );
}
