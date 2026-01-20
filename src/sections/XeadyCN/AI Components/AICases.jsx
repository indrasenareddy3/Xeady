import PropTypes from 'prop-types';

import Stack from '@mui/material/Stack';
import { alpha } from '@mui/material/styles';
import Grid from '@mui/material/Unstable_Grid2';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';

import SvgColor from 'src/components/svg-color';



// ----------------------------------------------------------------------

export default function AICases() {
    return (
        <Container
            sx={{
                py: { xs: 5, md: 8 },
                marginTop: "3rem"


            }}
        >
            <Stack sx={{ textAlign: 'center' }} spacing={2}>
                <Typography
                    variant="h2"

                >
                    Our AI and ML Use Cases
                </Typography>
                <Typography variant='body' sx={{ fontFamily: "sans-serif", fontSize: "19px", color: "text.secondary" }}>
                    Supply Chains with Creative Applications to Promote Productivity and Expansion.
                </Typography>
            </Stack><br /><br />
            <Stack spacing={3}>
                <Grid container spacing={3}>
                    <Grid xs={12} md={4}>
                        <BrandInfo
                            logo="https://cdn-icons-png.flaticon.com/128/1260/1260103.png"
                            name="Marketing & Sales"
                            description=" To improve the marketing tactics and boost revenue growth for our clients, we use recommendation systems, sales forecasting, customer segmentation, and predictive analytics. "
                            path="#"
                            sx={{ height: 1 }}
                        />
                    </Grid>
                    <Grid xs={12} md={4}>
                        <BrandInfo
                            logo="https://cdn-icons-png.flaticon.com/128/3976/3976555.png"
                            name="Education"
                            description="Enhancing teaching and learning experiences to improve academic achievements is our area of expertise, which includes personalized learning, adaptive assessments, and content recommendation engines. "
                            path="#"
                            sx={{ height: 1 }}
                        />
                    </Grid>

                    <Grid xs={12} md={4}>
                        <BrandInfo
                            logo="https://cdn-icons-png.flaticon.com/128/6512/6512351.png"
                            name="Healthcare"
                            description="In order to provide solutions that enhance patient care and outcomes in healthcare settings, we specialize in medical imaging analysis, patient risk assessment, drug discovery, and remote patient monitoring. "
                            path="#"
                            sx={{ height: 1 }}
                        />
                    </Grid>


                </Grid>

                <Grid container spacing={3}>
                    <Grid xs={12} md={4}>
                        <BrandInfo
                            logo="https://cdn-icons-png.flaticon.com/128/3635/3635987.png"
                            name="Banking & Fintech"
                            description="When it comes to the improving financial services and consumer experiences, we are experts in algorithmic trading, fraud detection, credit scoring, credit analysis and customer service automation. "
                            path="#"
                            sx={{ height: 1 }}
                        />
                    </Grid>
                    <Grid xs={12} md={4}>
                        <BrandInfo
                            logo="https://cdn-icons-png.flaticon.com/128/679/679746.png"
                            name="eCommerce"
                            description="Personalized suggestions, dynamic pricing, inventory control, and picture recognition technology are all included in our solutions, which help eCommerce companies increase sales and improve online shopping. "
                            path="#"
                            sx={{ height: 1 }}
                        />
                    </Grid>

                    <Grid xs={12} md={4}>
                        <BrandInfo
                            logo="https://cdn-icons-png.flaticon.com/128/2029/2029234.png"
                            name="Data Science"
                            description=" We enable organizations to make data-driven decisions by utilizing predictive modeling, natural language processing (NLP), time analysis to uncover insights and guide decision-making in a variety of industries. "
                            path="#"
                            sx={{ height: 1 }}
                        />
                    </Grid>


                </Grid>

                <Grid container spacing={3}>
                    <Grid xs={12} md={4}>
                        <BrandInfo
                            logo="https://cdn-icons-png.flaticon.com/128/4750/4750287.png"
                            name="Smart Utilities"
                            description=" Our skills improve the energy efficiency and dependability for smart utility management. They include energy demand forecasts, asset maintenance optimization, smart meter analytics review, and grid optimization. "
                            path="#"
                            sx={{ height: 1 }}
                        />
                    </Grid>
                    <Grid xs={12} md={4}>
                        <BrandInfo
                            logo="https://cdn-icons-png.flaticon.com/128/7827/7827955.png"
                            name="Cyber Security"
                            description=" As experts in cybersecurity, we help our clients by enhancing defenses against cyberattacks and reducing risks through anomaly detection, threat intelligence, user behavior analytics, and security automation. "
                            path="#"
                            sx={{ height: 1 }}
                        />
                    </Grid>

                    <Grid xs={12} md={4}>
                        <BrandInfo
                            logo="https://cdn-icons-png.flaticon.com/128/8922/8922073.png"
                            name="Recruitment & HR"
                            description="We simplify personnel management procedures and assist HR initiatives for businesses with our experience in resume screening, candidate matching, employee retention analysis, and performance management systems. "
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
