import Stack from '@mui/material/Stack';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Unstable_Grid2';
import Typography from '@mui/material/Typography';

// import { paths } from 'src/routes/paths';
// import { RouterLink } from 'src/routes/components';

// import Image from 'src/components/image';
// import Iconify from 'src/components/iconify';

// ----------------------------------------------------------------------



// ----------------------------------------------------------------------

export default function Commerce() {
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

                            <Typography variant="h2" sx={{ textAlign: "center" }}> If your eCommerce website isn&apos;t set up correctly it isn&apos;t going
                                to bring you any money. And in fact, it will probably cost you.</Typography>

                            <Typography sx={{ color: 'text.secondary', fontSize: "19px", textAlign: "center" }}>
                                The Difference Is Always Made by the Correct Team. The proper team with the right knowledge and experience is needed to build a successful project. Our committed development team assembles subject matter experts from many industries to produce excellent outcomes, guaranteeing the timely and successful completion of your project. You can rely on our staff to handle your project expertly and to collaborate closely with you to make sure your objectives are achieved.
                                Find out more about our group and how we can support you in reaching your objectives.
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
