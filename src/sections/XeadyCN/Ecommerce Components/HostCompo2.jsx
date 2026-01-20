
import Container from '@mui/material/Container';
import Grid from '@mui/material/Unstable_Grid2';

import { _courses1 } from 'src/_mock';
import Host2 from 'src/assets/data/Images2/Host2.jpg'

import Image from 'src/components/image';

import ElearningCourseDetailsSummary1 from 'src/sections/_elearning/details/elearning-course-details-summary2'; 
// ----------------------------------------------------------------------

const LISTS = [
    'First Class Flights',
    '5 Star Accommodations',
    'Inclusive Packages',
    'Latest Model Vehicles',
];

// ----------------------------------------------------------------------

export default function HostCompo2() {
    const _mockCourse = _courses1[0];
    return (
        <Container
            sx={{
                pt: { xs: 20, md: 20 },
                pb: { xs: 10, md: 15 },

            }}
        >
            <Grid container spacing={5}>


                <Grid xs={12} md={6} lg={6}>
                    {/* <Stack spacing={3} sx={{ mb: 5 }}>
                        <Typography variant="h2">Offline SEO</Typography>

                        <Typography sx={{ color: 'text.secondary' }}>
                            Aenean commodo ligula eget dolor. Sed hendrerit. Vestibulum ante ipsum primis in
                            faucibus orci luctus et ultrices posuere cubilia Curae; In ac dui quis mi consectetuer
                            lacinia.
                        </Typography>

                        <Stack spacing={2}>
                            {LISTS.map((text) => (
                                <Stack key={text} direction="row" alignItems="center">
                                    <Box
                                        component="span"
                                        sx={{
                                            mr: 2,
                                            width: 6,
                                            height: 6,
                                            borderRadius: '50%',
                                            bgcolor: 'primary.main',
                                        }}
                                    />
                                    {text}
                                </Stack>
                            ))}
                        </Stack>
                    </Stack> */}
                    <ElearningCourseDetailsSummary1 course={_mockCourse} />
                    {/* 
                    <Button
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
                <Grid xs={12} md={6} lg={6} sx={{ marginTop: "-8rem" }}>
                    <Image src = {Host2} alt='Advance Ecommerce Solutions'/>
                </Grid>
            </Grid>
        </Container>
    );
}
