import PropTypes from 'prop-types';

import Stack from '@mui/material/Stack';
import { alpha } from '@mui/material/styles';
import Grid from '@mui/material/Unstable_Grid2';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';

import SvgColor from 'src/components/svg-color';

// import EcommerceProductItemFeaturedByBrand from '../product/item/ecommerce-product-item-featured-by-brand';

// ----------------------------------------------------------------------

export default function ABenefits() {
    return (
        <Container
            sx={{
                marginTop: "5rem"
            }}
        >
            <Typography
                variant="h2"
                sx={{
                    mb: 8,
                    textAlign: "center",
                }}
            >
                Data Analysis Techniques We Adopt
            </Typography>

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
                        name="Statistical Analysis"
                        description="Examining and summarizing data using statistical techniques, such as correlation, central tendency, dispersion, and hypothesis testing."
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
                        name="
                        Diagnostic Analysis"
                        description=" Finding trends and patterns in data to identify underlying problems or patterns; this is frequently done through root cause analysis and exploratory data analysis."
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
                        name="
                        Predictive Analysis"
                        description="Predicting future trends or outcomes using machine learning algorithms and predictive modeling approaches based on past data patterns."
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
                        name="
                        Prescriptive Analysis"
                        description="Extending beyond forecasting to offer practical suggestions or decision assistance, use simulation and optimization methods to ascertain the optimal path of action considering diverse limitations and goals."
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



        </Stack >
    );
}

BrandInfo.propTypes = {
    logo: PropTypes.node,
    sx: PropTypes.object,
    name: PropTypes.string,
    path: PropTypes.string,
    description: PropTypes.string,
};
