import PropTypes from 'prop-types';

import Stack from '@mui/material/Stack';
import { alpha } from '@mui/material/styles';
import Grid from '@mui/material/Unstable_Grid2';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';

import Iconify from 'src/components/iconify';


// ----------------------------------------------------------------------

export default function ARcases() {
    return (
        <Container
            sx={{
                py: { xs: 5, md: 8 },
                marginBottom: "3rem",
            
            }}
        >
            <Stack sx={{ textAlign: "center", marginBottom: "3rem" }} spacing={2}>
                <Typography
                    variant="h2"
                    sx={{

                        textAlign: { xs: 'center', md: 'unset' },
                    }}
                >
                    AR/VR Use Cases
                </Typography>
                <Typography variant='body' sx={{ fontSize: "19px", fontFamily: "sans-serif", color: "text.secondary" }}>
                    Discover the Vast Variety of Use Cases Revolutionizing Sectors and Improving User Experiences
                </Typography>
            </Stack>
            <Grid container spacing={4}>
                <Grid xs={12} md={4}>
                    <BrandInfo
                        logo={<Iconify icon="tdesign:architecture-hui-style" width={40} />}
                        name="Architecture"
                        description=" Architects and clients can explore structures before construction begins and make educated judgments by being able to visualize and interact with architectural concepts in three dimensions (3D)."
                        path="#"
                        sx={{ height: 1 }}
                    />
                </Grid>
                <Grid xs={12} md={4}>
                    <BrandInfo
                        logo={<Iconify icon="carbon:ibm-elo-automotive-compliance" width={40} />}
                        name="Automotive"
                        description="Virtual reality is altering the design, manufacturing, and marketing processes by enabling the simulation of vehicle designs, test drive experiences, and highlight features."
                        path="#"
                        sx={{ height: 1 }}
                    />
                </Grid>
                <Grid xs={12} md={4}>
                    <BrandInfo
                        logo={<Iconify icon="fluent:building-retail-toolbox-20-filled" width={40} />}
                        name="Retail"
                        description="In order to help customers make educated judgments about what to buy from the comfort of their homes, virtual try-ons, product visualization, and interactive showcases can improve store experiences."
                        path="#"
                        sx={{ height: 1 }}
                    />
                </Grid>


            </Grid>

            <Grid container spacing={4}>
                <Grid xs={12} md={4}>
                    <BrandInfo
                        logo={<Iconify icon="carbon:tour" width={40} />}
                        name="Tourism"
                        description="User-friendly virtual travel experiences, landmark tours, and interactive guides are provided to transport users to virtual destinations and improve tourism promotion and discovery."
                        path="#"
                        sx={{ height: 1 }}
                    />
                </Grid>
                <Grid xs={12} md={4}>
                    <BrandInfo
                        logo={<Iconify icon="maki:gaming" width={40} />}
                        name="Gaming"
                        description="By combining realistic settings, dynamic gameplay, and social interaction to create immersive gaming experiences, you can transform the gaming industry and achieve previously unheard-of levels of immersion and engagement."
                        path="#"
                        sx={{ height: 1 }}
                    />
                </Grid>
                <Grid xs={12} md={4}>
                    <BrandInfo
                        logo={<Iconify icon="healthicons:military-worker" width={40} />}
                        name="Military"
                        description="Enhance training effectiveness and preparedness by conducting mission planning exercises, simulating combat scenarios, and providing soldiers with realistic virtual surroundings."
                        path="#"
                        sx={{ height: 1 }}
                    />
                </Grid>


            </Grid>

            <Grid container spacing={4}>
                <Grid xs={12} md={4}>
                    <BrandInfo
                        logo={<Iconify icon="arcticons:fashion-arena-fashion-club" width={40} />}
                        name="Fashion"
                        description="To help clients visualize and customize fashion items before they buy them, enable virtual fashion shows, virtual fitting rooms, and augmented reality try-ons."
                        path="#"
                        sx={{ height: 1 }}
                    />
                </Grid>
                <Grid xs={12} md={4}>
                    <BrandInfo
                        logo={<Iconify icon="fluent-mdl2:education" width={40} />}
                        name="Education"
                        description="Enhance student engagement and comprehension across a range of courses by facilitating immersive learning experiences through the use of virtual field trips, interactive simulations, and 3D models."
                        path="#"
                        sx={{ height: 1 }}
                    />
                </Grid>
                <Grid xs={12} md={4}>
                    <BrandInfo
                        logo={<Iconify icon="fluent:design-ideas-24-regular" width={40} />}
                        name="Interior Design"
                        description="Design professionals and clients can experiment with various furniture configurations, color schemes, and layouts prior to execution by using virtual reality to visualize and personalize interior spaces."
                        path="#"
                        sx={{ height: 1 }}
                    />
                </Grid>


            </Grid>
        </Container>
    );
}

// ----------------------------------------------------------------------

function BrandInfo({ logo, name, description, path, sx, ...other }) {
    return (
        <Stack
            alignItems="center"
            justifyContent="center"
            sx={{
                p: 5,
                borderRadius: 2,
                textAlign: 'center',
                border: (theme) => `solid 1px ${alpha(theme.palette.grey[500], 0.24)}`,
                ...sx,
            }}
            {...other}
        >
            {logo}

            <Typography variant="h4" sx={{ mt: 2, mb: 1 }}>
                {name}
            </Typography>

            <Typography variant="body2" sx={{ color: 'text.secondary', fontSize: "19px", fontFamily: 'sans-serif' }}>
                {description}
            </Typography>


        </Stack>
    );
}

BrandInfo.propTypes = {
    logo: PropTypes.node,
    sx: PropTypes.object,
    name: PropTypes.string,
    path: PropTypes.string,
    description: PropTypes.string,
};
