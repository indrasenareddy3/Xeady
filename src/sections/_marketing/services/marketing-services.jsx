import Stack from '@mui/material/Stack';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Unstable_Grid2';
import Typography from '@mui/material/Typography';


// ----------------------------------------------------------------------


// ----------------------------------------------------------------------

export default function MarketingServices() {
  return (
    <Container
      sx={{
        pt: { xs: 10, md: 15 },
        pb: { xs: 5, md: 10 },
        marginTop: '-7rem',
        marginBottom: '4rem',
      }}
    >
      <Grid container spacing={3} justifyContent="space-between" alignItems="center">
        {/* <Grid xs={12} md={6} lg={5}>
          <Image alt="services" src="/assets/illustrations/illustration_services.svg" />
        </Grid> */}

        <Grid xs={12} md={12} lg={12}>
          <Stack spacing={3} sx={{ mb: 5, justifyContent: 'center' }}>
            <Typography variant="h2" sx={{ textAlign: 'center' }}>
              Why It Matters
            </Typography>
            <Typography variant="h3">Ten Hours Buffer</Typography>

            <Typography sx={{ color: 'text.secondary', fontSize: '19px' }}>
              A ten-hour monthly buffer ensures that your project can adapt to urgent modifications
              or last-minute needs without throwing off the plan as a whole. This flexibility allows
              you to rapidly resolve problems and make adjustments, which helps you stay on schedule
              and successfully finish all requirements for your project.
            </Typography>
          </Stack>
          <Stack spacing={3} sx={{ mb: 5, justifyContent: 'center' }}>
            <Typography variant="h3">Project Coordinator</Typography>

            <Typography sx={{ color: 'text.secondary', fontSize: '19px' }}>
              A dedicated project coordinator is necessary to guarantee effective workflow
              management and seamless communication. They ensure that all project requirements are
              successfully met while upholding the promptness and organization of the work. This
              role is critical to preventing bottlenecks, promptly resolving issues, and ensuring
              the project proceeds without incident.
            </Typography>
          </Stack>
          <Stack spacing={3} sx={{ mb: 5, justifyContent: 'center' }}>
            <Typography variant="h3">Success Manager</Typography>

            <Typography sx={{ color: 'text.secondary', fontSize: '19px' }}>
              A success manager plays a crucial role in overseeing the whole course of your project
              and ensuring that your objectives are fulfilled and your expectations are exceeded.
              Offering strategic insights, maintaining a high level of client satisfaction
              throughout the project lifecycle, and aligning the project deliverables with your
              business goals are all priorities for them.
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
  );
}
