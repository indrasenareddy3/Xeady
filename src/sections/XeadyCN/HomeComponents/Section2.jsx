import Stack from '@mui/material/Stack';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Unstable_Grid2';
import Typography from '@mui/material/Typography';

// import { paths } from 'src/routes/paths';
// import { RouterLink } from 'src/routes/components';

// import Image from 'src/components/image';
// import Iconify from 'src/components/iconify';

// ----------------------------------------------------------------------

const LISTS = [
  'First Class Flights',
  '5 Star Accommodations',
  'Inclusive Packages',
  'Latest Model Vehicles',
];

// ----------------------------------------------------------------------

export default function Section2() {
  return (
    <main style={{ backgroundColor: '#f2f2f2' }}>
      <Container
        sx={{
          pt: { xs: 10, md: 15 },
          pb: { xs: 5, md: 10 },
        }}
      >
        <Grid container spacing={3} justifyContent="space-between" alignItems="center">
          {/* <Grid xs={12} md={6} lg={5}>
          <Image alt="services" src="/assets/illustrations/illustration_services.svg" />
        </Grid> */}

          <Grid xs={12} md={12} lg={12}>
            <Stack spacing={3} sx={{ mb: 5, justifyContent: 'center' }}>
              <Typography variant="h2" sx={{ textAlign: 'center' }}>
                Embrace the Digital Revolution with Our Custom Software Solutions
              </Typography>

              <Typography sx={{ color: 'text.secondary', fontSize: '19px', textAlign: 'center' }}>
                You can keep up with technological advancements with our custom software
                solutions, tailored to your specific needs. In an era marked by digital
                transformation, our expertise aids businesses in thriving in the quickly evolving
                business environment. Our goal is to give you the tools you need to adopt innovation
                and stay ahead of the curve, whether that means streamlining processes or improving
                consumer experiences. Join forces with us to unleash the full potential of the
                digital revolution.{' '}
              </Typography>
            </Stack>

            {/* <Button
            component={RouterLink}
            href={paths.marketing.caseStudies}
            size="large"
            color="inherit"
            variant="outlined"
            endIcon={<Iconify icon="carbon:chevron-right" />}
          >
            Check Our Work
          </Button> */}
          </Grid>
        </Grid>
      </Container>
    </main>
  );
}
