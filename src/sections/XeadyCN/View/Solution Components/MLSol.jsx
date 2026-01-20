import PropTypes from 'prop-types';

import Stack from '@mui/material/Stack';
import { alpha } from '@mui/material/styles';
import Grid from '@mui/material/Unstable_Grid2';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';



// ----------------------------------------------------------------------

export default function MLSol() {
    return (
        <Container
            sx={{
                py: { xs: 5, md: 8 },
               
               
            }}
        >
            <Stack sx={{ textAlign: "center", marginBottom: "3rem" }} spacing={2}>
                <Typography
                    variant="h2"
                    sx={{

                        textAlign: { xs: 'center', md: 'unset' },
                    }}
                >
                   Discover the AI/ML solutions 
                </Typography>
                
            </Stack>
            <Grid container spacing={4}>
                <Grid xs={12} md={4}>
                    <BrandInfo
                        name="Pedestrain Counts"
                        description=" Organizations can analyze foot traffic outside their facilities to better understand market size and volume trends by using pedestrian counts, sometimes referred to as footfall."
                        path="#"
                        sx={{ height: 1 }}
                    />
                </Grid>
                <Grid xs={12} md={4}>
                    <BrandInfo
                        name="Door Counts"
                        description="To better measure operations and marketing campaigns, use guest/door counts to determine the number of individuals entering and leaving your store, venue, attraction, or other sites."
                        path="#"
                        sx={{ height: 1 }}
                    />
                </Grid>
                <Grid xs={12} md={4}>
                    <BrandInfo
                        name="Vehicle Counts"
                        description="To gauge the amount of traffic, count the number of cars entering and leaving a given region, as well as the number of visitors and customers."
                        path="#"
                        sx={{ height: 1 }}
                    />
                </Grid>


            </Grid>

            <Grid container spacing={4}>
                <Grid xs={12} md={4}>
                    <BrandInfo
                        name="Staff Detection"
                        description="Businesses may improve customer happiness and engagement by gaining insight into where their employees should focus their attention by measuring staff behavior."
                        path="#"
                        sx={{ height: 1 }}
                    />
                </Grid>
                <Grid xs={12} md={4}>
                    <BrandInfo
                        name="Vehicle Classification"
                        description="Vehicle classification, which is crucial for toll collecting, autonomous driving systems and improving the efficiency and safety of transportation, classifies various car kinds in pictures or videos."
                        path="#"
                        sx={{ height: 1 }}
                    />
                </Grid>
                <Grid xs={12} md={4}>
                    <BrandInfo
                        name="Optical Character Recognition"
                        description="Using optical character recognition (OCR), which reads characters on automobiles automatically, businesses may categorize and profile their clientele."
                        path="#"
                        sx={{ height: 1 }}
                    />
                </Grid>


            </Grid>

            <Grid container spacing={4}>
                <Grid xs={12} md={4}>
                    <BrandInfo
                        name="License Plate Recognition"
                        description="With license plate recognition (LPR), companies may rapidly and precisely catalog license plates from any car that pulls into their lot."
                        path="#"
                        sx={{ height: 1 }}
                    />
                </Grid>
                <Grid xs={12} md={4}>
                    <BrandInfo
                        name="Logo Detection"
                        description="Vehicle monitoring can be made easier and their clientele more contextualized by using Logo Detection, which automatically detects vehicle logos. "
                        path="#"
                        sx={{ height: 1 }}
                    />
                </Grid>
                <Grid xs={12} md={4}>
                    <BrandInfo
                        name="Meter Reading"
                        description="Business automation of multiple meter monitoring to simplify utility usage management can be facilitated by meter reading. "
                        path="#"
                        sx={{ height: 1 }}
                    />
                </Grid>


            </Grid>

            {/* <Grid container spacing={4}>
                <Grid xs={12} md={4}>
                    <BrandInfo
                        logo={<Iconify icon="arcticons:fashion-arena-fashion-club" width={40} />}
                        name="Fashion"
                        description="Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor. Aenean massa. Cum sociis natoque penatibus et magnis dis parturient montes"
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


            </Grid> */}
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
           

            <Typography variant="h4" sx={{ mt: 2, mb: 1 }}>
                {name}
            </Typography>

            <Typography variant="body2" sx={{ color: 'text.secondary', fontSize: "18px", fontFamily: 'sans-serif' }}>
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
