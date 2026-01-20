import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Grid from '@mui/material/Unstable_Grid2';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import { alpha, useTheme } from '@mui/material/styles';

import { bgGradient } from 'src/theme/css';

// ----------------------------------------------------------------------

export default function FrontHero() {
  const theme = useTheme();

  return (
    <Box
      sx={{
        ...bgGradient({
          color: alpha(theme.palette.grey[900], 0.8),
          imgUrl: '/assets/background/overlay_2.jpg',
        }),
        pt: 15,
        overflow: 'hidden',
        alignItems: 'center',
        justifyContent: 'center',
        pb: { xs: 10, md: 15 },
        display: { md: 'flex' },
        minHeight: { md: '100vh' },
        marginTop: '5rem',
      }}
    >
      <Container sx={{ height: '10%' }}>
        <Grid container spacing={3} justifyContent="space-between">
          <Grid xs={12} md={6} lg={7}>
            <Stack
              spacing={5}
              sx={{
                textAlign: { xs: 'center', md: 'unset' },
              }}
            >
              <Stack spacing={5}>
                <Typography variant="h1" sx={{ color: 'common.white' }}>
                  Hire
                  <Box component="span" sx={{ color: 'primary.main' }}>
                    Expert Frontend
                  </Box>
                  Developers
                </Typography>

                <Typography sx={{ color: 'grey.500', fontFamily: 'sans-serif', fontSize: '19px' }}>
                  Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula
                  eget dolor. Aenean massa. Cum sociis natoque penatibus et magnis dis parturient
                  montes, nascetur ridiculus mus.
                  <br />
                  <br />
                  Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula
                  eget dolor.
                </Typography>
              </Stack>

              {/* {renderFilters} */}

              {/* {renderBrands}

                    {renderSummary} */}
            </Stack>
          </Grid>

          {/* {mdUp && (
                        <Grid xs={12} md={3} lg={5}>
                            <CareerHeroIllustration />
                        </Grid>
                    )} */}
        </Grid>
      </Container>
    </Box>
  );
}
