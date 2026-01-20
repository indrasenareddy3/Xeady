import PropTypes from 'prop-types';

import Stack from '@mui/material/Stack';
import { alpha } from '@mui/material/styles';
import Grid from '@mui/material/Unstable_Grid2';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';

import SvgColor from 'src/components/svg-color';

// import EcommerceProductItemFeaturedByBrand from '../product/item/ecommerce-product-item-featured-by-brand';

// ----------------------------------------------------------------------

export default function OurKey() {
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
                    textAlign: "center",
                }}
            >
                Our Key Differentiators
            </Typography>
            <Typography sx={{ textAlign: "center", fontSize: "19px", marginTop: "-3rem", fontFamily: 'sans-serif', color: "text.secondary" }}>
                Our Core Differentiators Help Us Stand Out in the Delivery of Personalized Solutions and Outstanding Service
            </Typography><br /><br />

            <Grid container spacing={5}>
                <Grid xs={12} md={6} lg={6}>
                    <BrandInfo
                        logo={<SvgColor
                            src="https://cdn-icons-png.flaticon.com/128/1584/1584808.png"
                            color="info"
                            sx={{
                                width: 64,
                                height: 64,
                                mx: 'auto',
                                bgcolor: 'primary.main',
                            }}
                        />}
                        name="Documentation"
                        description=" For each project, we place a high priority on thorough and understandable documentation. Our thorough documentation assures openness, promotes cooperation, and provides developers and clients with insightful information and guidance."
                        path="#"
                        sx={{ height: 1 }}
                    />
                </Grid>
                <Grid xs={12} md={6} lg={6}>
                    <BrandInfo
                        logo={<SvgColor
                            src="https://cdn-icons-png.flaticon.com/128/13380/13380401.png"
                            color="info"
                            sx={{
                                width: 64,
                                height: 64,
                                mx: 'auto',
                                bgcolor: 'primary.main',
                            }}
                        />}
                        name="Statistics"
                        description=" Making decisions based on data is the foundation of what we do. We employ analytics and statistics to obtain insightful knowledge about user behavior, project performance, and market trends. This knowledge helps us make wise decisions and maximize our success methods."
                        path="#"
                        sx={{ height: 1 }}
                    />
                </Grid>
                <Grid xs={12} md={6} lg={6}>
                    <BrandInfo
                        logo={<SvgColor
                            src="/assets/icons/ic_real_time.svg"
                            color="info"
                            sx={{
                                width: 64,
                                height: 64,
                                mx: 'auto',
                                bgcolor: 'primary.main',
                            }}
                        />}
                        name="Security"
                        description=" In everything we do, security is a given. We go above and beyond to guarantee the confidentiality, integrity, and availability of our clients' data and systems, from strong authentication and encryption mechanisms to frequent security assessments and updates."
                        path="#"
                        sx={{ height: 1 }}
                    />
                </Grid>
                <Grid xs={12} md={6} lg={6}>
                    <BrandInfo
                        logo={<SvgColor
                            src="https://cdn-icons-png.flaticon.com/128/1570/1570102.png"
                            color="info"
                            sx={{
                                width: 64,
                                height: 64,
                                mx: 'auto',
                                bgcolor: 'primary.main',
                            }}
                        />}
                        name="Components"
                        description=" We approach development in a modular fashion, dissecting tasks into interchangeable parts. This results in faster development times as well as improved quality and efficiency by guaranteeing maintainability, scalability, and consistency across projects."
                        path="#"
                        sx={{ height: 1 }}
                    />
                </Grid>

                {/* <Grid xs={12} md={8}>
          <Box
            gap={3}
            display="grid"
            gridTemplateColumns={{
              xs: 'repeat(1, 1fr)',
              sm: 'repeat(2, 1fr)',
            }}
          >
            {_products.slice(4, 8).map((product) => (
              <EcommerceProductItemFeaturedByBrand key={product.id} product={product} />
            ))}
          </Box>
        </Grid> */}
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
