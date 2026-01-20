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

export default function HySection() {
    return (
        <main style={{ backgroundColor: "#f2f2f2" }}>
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
                        <Stack spacing={3} sx={{ mb: 5, justifyContent: "center" }}>

                            <Typography variant="h2" sx={{ textAlign: "center" }}>Hire Hybrid App developers to build ROI-enhancing, flexible for integration apps that offer excellent user experience across many platforms</Typography>

                            <Typography sx={{ color: 'text.secondary', fontSize: "19px", textAlign: "center" }}>
                                Building adaptable, cross-platform apps with a strong return on investment can be done affordably by hiring hybrid app developers. Compared to creating native applications separately, hybrid apps save 60–80% of the development time and give superior cross-platform design consistency because they employ a single codebase to run on both iOS and Android. Additionally, they provide a fantastic user experience by allowing access to both iOS and Android functionalities.
                                Popular design tools like HTML, CSS, and JavaScript may be used to create an aesthetically pleasing and creative interface.                            </Typography>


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
