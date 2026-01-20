import PropTypes from 'prop-types';

import Stack from '@mui/material/Stack';
import { alpha } from '@mui/material/styles';
import Grid from '@mui/material/Unstable_Grid2';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';

import SvgColor from 'src/components/svg-color';



// ----------------------------------------------------------------------

export default function Designs() {
    return (
        <Container
            sx={{
                py: { xs: 5, md: 8 },

            }}
        >
            <Typography
                variant="h2"
                sx={{
                    mb: 8,
                    textAlign: 'center'
                }}
            >
                We Create Designs for Emerging Markets
            </Typography>
            <Stack spacing={3}>
                <Grid container spacing={3}>
                    <Grid xs={12} md={4}>

                        <BrandInfo

                            logo="https://cdn-icons-png.flaticon.com/128/1449/1449158.png"
                            name="Data Science"
                            description="We provide clever solutions to glean insights and promote well-informed decision-making by using the power of data. We enable companies to realize the full value of their data using machine learning models and predictive analytics. "
                            path="#"
                            sx={{ height: 1 }}
                        />
                    </Grid>
                    <Grid xs={12} md={4}>
                        <BrandInfo
                            logo="https://cdn-icons-png.flaticon.com/128/11277/11277085.png"
                            name="Mobile, Web, & Hybrid Apps"
                            description=" We excel in web, mobile, and hybrid app development, ensuring seamless cross-platform experiences. Our innovative apps adapt to evolving market needs, be it iOS, Android, or cross-platform "
                            path="#"
                            sx={{ height: 1 }}
                        />
                    </Grid>

                    <Grid xs={12} md={4}>
                        <BrandInfo
                            logo="https://cdn-icons-png.flaticon.com/128/826/826118.png"
                            name="Artificial Intelligence (AI)"
                            description="Intelligent solutions enhance productivity, automate tasks, and offer personalized user experiences by integrating cutting-edge AI technologies. Our AI solutions, including recommendation engines and chatbots, boost productivity"
                            path="#"
                            sx={{ height: 1 }}
                        />
                    </Grid>


                </Grid>


            </Stack>

            <Stack spacing={3} sx={{ marginTop: "2rem" }}>
                <Grid container spacing={3}>
                    <Grid xs={12} md={4}>
                        <BrandInfo
                            logo="https://cdn-icons-png.flaticon.com/128/6080/6080704.png"
                            name="Internet of Things (IoT)"
                            description=" Businesses may get real-time data, streamline processes, and generate new revenue streams by linking gadgets and sensors. Our Internet of Things solutions enable businesses to take advantage of the enormous potential that connected ecosystems bring. "
                            path="#"
                            sx={{ height: 1 }}
                        />

                    </Grid>
                    <Grid xs={12} md={4}>
                        <BrandInfo
                            logo="https://cdn-icons-png.flaticon.com/128/1349/1349937.png"
                            name="Blockchain"
                            description="We use blockchain technology to develop decentralized, transparent, and safe solutions that transform whole sectors. Through the use of decentralized applications (DApps) and smart contracts, we promote innovation and confidence in developing markets. "
                            path="#"
                            sx={{ height: 1 }}
                        />
                    </Grid>

                    <Grid xs={12} md={4}>
                        <BrandInfo
                            logo="https://cdn-icons-png.flaticon.com/128/2488/2488272.png"
                            name="Augmented Reality (AR)"
                            description="Our augmented reality technologies offer immersive experiences that seamlessly integrate digital material with real-world environments, revolutionizing the way users engage with the physical world. We make augmented reality applications come to life. "
                            path="#"
                            sx={{ height: 1 }}
                        />
                    </Grid>


                </Grid>


            </Stack>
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
            <SvgColor src={logo} sx={{ width: 48, height: 48,bgcolor:"primary.main" }} />


            <Typography variant="h4" sx={{ mt: 2, mb: 1 }}>
                {name}
            </Typography>

            <Typography variant="body2" sx={{ color: 'text.secondary', fontFamily: "sans-serif", fontSize: "19px" }}>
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
