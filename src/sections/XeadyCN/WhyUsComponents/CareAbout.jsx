import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Unstable_Grid2';
import Typography from '@mui/material/Typography';

// import { paths } from 'src/routes/paths';
// import { RouterLink } from 'src/routes/components';

// import Image from 'src/components/image';
// import Iconify from 'src/components/iconify';

// ----------------------------------------------------------------------

// ----------------------------------------------------------------------

export default function CareAbout() {
  return (
    <main style={{ backgroundColor: '#f2f2f2' }}>
      <Container
        sx={{
          pt: { xs: 10, md: 15 },
          pb: { xs: 5, md: 10 },
          marginTop: '-7rem',
        }}
      >
        <Grid container spacing={3} justifyContent="space-between" alignItems="center">
          {/* <Grid xs={12} md={6} lg={5}>
          <Image alt="services" src="/assets/illustrations/illustration_services.svg" />
        </Grid> */}

          <Grid xs={12} md={12} lg={12}>
            <Stack spacing={3} sx={{ mb: 5, textAlign: 'center' }}>
              <Typography variant="h2">We Care About Our Employees!</Typography>

              <Typography sx={{ color: 'text.secondary', fontSize: '19px' }}>
                The people that work for our company are its greatest asset. Our main priorities are
                their well-being, professional growth, and contentment at work. When a team operates
                in a welcoming and supportive atmosphere, everyone feels valued and motivated to
                give it their all.
              </Typography>
            </Stack>
            <Stack spacing={3} sx={{ mb: 5, justifyContent: 'center' }}>
              <Typography variant="h3">Professional Development Opportunities</Typography>

              <Typography sx={{ color: 'text.secondary', fontSize: '19px' }}>
                By providing our employees with several opportunities to grow in their professions,
                we significantly invest in their futures. From mentorship programs and professional
                advancement pathways to training seminars and continuous learning initiatives, we
                make sure our employees have the resources and assistance they need to excel in
                their careers.
              </Typography>
            </Stack>
            <Stack spacing={3} sx={{ mb: 5, justifyContent: 'center' }}>
              <Typography variant="h3">Work-Life Balance</Typography>

              <Typography sx={{ color: 'text.secondary', fontSize: '19px' }}>
                We understand how important it is to have a healthy work-life balance. With our
                generous leave policies, all-inclusive wellness programs, and adaptable work
                schedules, people can effectively manage their personal and professional lives. By
                promoting a balanced lifestyle, we hope to raise productivity and overall job
                satisfaction.
              </Typography>
            </Stack>
            <Container style={{ textAlign: 'center', marginTop: '2rem' }}>
              <Button variant="contained" color="primary" size="large" href="/ContactUS">
                BOOK A CALL
              </Button>
            </Container>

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
