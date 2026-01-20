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

export default function MagSection() {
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

                            <Typography variant="h2" sx={{ textAlign: "center" }}>Helping Businesses Identify ECommerce Potential Through Offshore Magento Development Services</Typography>

                            <Typography sx={{ color: 'text.secondary', fontSize: "19px", textAlign: "center" }}>
                                Our offshore Magento development services unlock the full potential of e-commerce by giving companies affordable access to a specialized pool of knowledgeable experts that know how to fully utilize Magento&apos;s extensive possibilities. Our offshore teams provide scalability, flexibility, and knowledge to identify and actualize firms specific e-commerce aspirations, from adapting themes to incorporating complex functionality. Businesses can increase their online growth, streamline operations, cut expenses, and get a competitive edge in today&apos;s digital economy by outsourcing development activities.                            </Typography>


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
