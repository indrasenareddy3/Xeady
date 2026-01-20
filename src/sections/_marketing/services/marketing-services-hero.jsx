import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import InputBase from '@mui/material/InputBase';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Unstable_Grid2';
import Typography from '@mui/material/Typography';
import { alpha, useTheme } from '@mui/material/styles';
import InputAdornment from '@mui/material/InputAdornment';

import { useResponsive } from 'src/hooks/use-responsive';

import { bgGradient } from 'src/theme/css';

import Iconify from 'src/components/iconify';

// ----------------------------------------------------------------------

export default function MarketingServicesHero() {
  const theme = useTheme();

  const mdUp = useResponsive('up', 'md');

  const renderForm = (
    <Stack spacing={2} direction={{ xs: 'column', md: 'row' }} alignItems={{ md: 'center' }}>
      <InputBase
        fullWidth
        startAdornment={
          <InputAdornment position="start">
            <Iconify icon="iconamoon:profile-thin" width={24} height="12px" sx={{ color: 'text.disabled' }} />
          </InputAdornment>
        }
        placeholder="Name"
        sx={{
          pl: 1.5,
          height: 48,
          borderRadius: 1,
          color: 'grey.800',
          bgcolor: 'common.white',
        }}
      />

      <InputBase
        fullWidth
        startAdornment={
          <InputAdornment position="start">
            <Iconify icon="carbon:email" width={24} sx={{ color: 'text.disabled' }} />
          </InputAdornment>
        }
        placeholder="Email"
        sx={{
          pl: 1.5,
          height: 48,
          borderRadius: 1,
          color: 'grey.800',
          bgcolor: 'common.white',
        }}
      />

      <Button
        fullWidth={!mdUp}
        color="primary"
        size="large"
        variant="contained"
        sx={{ flexShrink: 0 }}
      >
        Send
      </Button>
    </Stack>
  );

  return (
    <Box
      sx={{
        ...bgGradient({
          startColor: `${alpha(theme.palette.common.black, 0)} 0%`,
          endColor: `${theme.palette.common.black} 75%`,
          imgUrl: '/assets/images/marketing/marketing_services_hero.jpg',
        }),
        py: { xs: 15, md: 20 },
      }}
    >
      <Container>
        <Grid container spacing={3} justifyContent="center">
          <Grid xs={12} md={8}>
            <Stack
              spacing={3}
              sx={{
                mb: 5,
                mx: 'auto',

                textAlign: 'center',
                color: 'common.white',

              }}
            >
              <Typography variant="h1" sx={{ color: 'primary.main' }}>
                Software Development Services
              </Typography>

              <Typography sx={{ fontSize: "19px", fontFamily: 'sans-serif' }}>
                Utilize our software development services to grow your company. We create personalized solutions from conception to execution that efficiently engage clients and increase productivity.
                Together, let&apos;s create something amazing.
              </Typography>
            </Stack>

            {renderForm}
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
