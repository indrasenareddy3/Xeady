import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Grid from '@mui/material/Unstable_Grid2';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import { alpha, useTheme } from '@mui/material/styles';

import { bgGradient } from 'src/theme/css';

// ----------------------------------------------------------------------

export default function LandingHero() {
  const theme = useTheme();

  return (
    <Box
      sx={{
        ...bgGradient({
          startColor: `${alpha(theme.palette.common.black, 0)} 0%`,
          endColor: `${theme.palette.common.black} 80%`,
          direction: 'to left',
          // color: alpha(theme.palette.grey[900], 0.8),
          imgUrl:
            'https://images.shiksha.com/mediadata/ugcDocuments/images/wordpressImages/2021_12_Programming-vs-Web-Development.jpg',
        }),
        py: { xs: 15, md: 20 },
        pt: 15,
        overflow: 'hidden',
        alignItems: 'center',
        justifyContent: 'center',
        // pb: { xs: 10, md: 15 },
        display: { md: 'flex' },
        minHeight: { md: '100vh' },
      }}
    >
      <Container>
        <Grid container spacing={3} justifyContent="space-between">
          <Grid xs={12} md={6} lg={6}>
            <Stack
              spacing={5}
              sx={{
                textAlign: { xs: 'center', md: 'unset' },
              }}
            >
              <Stack spacing={5}>
                <Typography variant="h2" sx={{ color: 'common.white' }}>
                  Web
                  <Box component="span" sx={{ color: 'primary.main', marginLeft: '0.3rem' }}>
                    Application
                  </Box>
                  Development Services
                </Typography>

                <Typography sx={{ color: 'grey.500', fontFamily: 'sans-serif', fontSize: '19px' }}>
                  Use our web application development services to transform your online presence. We
                  provide solutions that are suited to your needs, from elegant interfaces to strong
                  functionality.
                  <br />
                  <br />
                </Typography>
              </Stack>

              {/* {renderFilters} */}

              {/* {renderBrands}

                    {renderSummary} */}
            </Stack>
          </Grid>

          {/* {mdUp && (
                        <Grid xs={12} md={6} lg={6}>
                            <CareerHeroIllustration />
                        </Grid>
                    )} */}
        </Grid>
      </Container>
    </Box>
  );
}
