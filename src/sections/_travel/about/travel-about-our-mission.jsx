import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Unstable_Grid2';
import Typography from '@mui/material/Typography';

import Image from 'src/components/image';

// ----------------------------------------------------------------------

const VISIONS = [
  {
    name: 'Client-Centric Service Excellence',
    description: 'Delivering exceptional services tailored to client needs for success.',
  },
  {
    name: 'Fostering a Culture of Collaboration and Growth',
    description: 'Fostering collaboration, creativity, and growth for team and clients.',
  },
  {
    name: 'Product Excellence that Redefines Industry Standards',
    description: 'Creating innovative products that lead and adapt to future trends.',
  },
];

// ----------------------------------------------------------------------

export default function TravelAboutOurVision() {
  return (
    <Container
      sx={{
        overflow: 'hidden',
        py: { xs: 5, md: 10 },
      }}
    >
      <Stack
        spacing={3}
        sx={{
          mb: { xs: 8, md: 5 },
          mx: { xs: 'auto', md: 'unset' },
        }}
      >
        <Typography sx={{ textAlign: 'center' }} variant="h2">
          Our Mission
        </Typography>

        {/* <Typography sx={{ color: 'text.secondary', textAlign: 'center' }}>
          Curabitur ullamcorper ultricies nisi. Aenean viverra rhoncus pede.
        </Typography> */}
      </Stack>

      <Grid
        container
        spacing={{ xs: 8, md: 3 }}
        justifyContent="space-between"
        alignItems={{ md: 'center' }}
      >
        <Grid xs={12} md={6} lg={5}>
          <Image alt="vision" src="/assets/illustrations/illustration_vision.svg" />
        </Grid>

        <Grid xs={12} md={6} lg={6}>
          <Stack alignItems={{ md: 'flex-end' }} sx={{ position: 'relative' }}>
            {VISIONS.map((vision, index) => {
              const { name, description } = vision;

              const firstVision = index === 0;

              const secondVision = index === 1;

              const thirdVision = index === 2;

              return (
                <Card
                  key={name}
                  sx={{
                    p: 4,
                    mt: 4,
                    width: { md: 'calc(50% - 16px)' },
                    ...(firstVision && {
                      top: { md: 0 },
                      left: { md: 0 },
                      bottom: { md: 0 },
                      my: { md: 'auto' },
                      boxShadow: { md: 0 },
                      maxHeight: { md: 304 },
                      display: { md: 'flex' },
                      position: { md: 'absolute' },
                      flexDirection: { md: 'column' },
                      justifyContent: { md: 'center' },
                    }),
                    ...(secondVision && {
                      boxShadow: (theme) => ({ md: theme.customShadows.z24 }),
                    }),
                    ...(thirdVision && {
                      boxShadow: { md: 0 },
                    }),
                  }}
                >
                  <Typography variant="h5" paragraph>
                    {name}
                  </Typography>

                  <Typography sx={{ color: 'text.secondary', fontSize: '18px' }}>
                    {description}
                  </Typography>
                </Card>
              );
            })}
          </Stack>
        </Grid>
      </Grid>
    </Container>
  );
}
