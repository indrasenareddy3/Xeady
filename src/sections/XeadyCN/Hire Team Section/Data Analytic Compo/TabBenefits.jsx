import PropTypes from 'prop-types';

import Stack from '@mui/material/Stack';
import { alpha } from '@mui/material/styles';
import Grid from '@mui/material/Unstable_Grid2';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';

import SvgColor from 'src/components/svg-color';

// import EcommerceProductItemFeaturedByBrand from '../product/item/ecommerce-product-item-featured-by-brand';

// ----------------------------------------------------------------------

export default function TabBenefits() {
    return (
        <Container

        >
            <Typography
                variant="h2"
                sx={{
                    mb: 8,
                    textAlign: "center",
                }}
            >
                Benefits of dApp Development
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
                        name="Beautiful Visualizations"
                        description="Our solutions simplify complex data into visually appealing graphics that are easy to understand at a glance, improving comprehension."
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
                        Powerful Computation"
                        description=" We can streamline difficult studies and facilitate quick and effective data processing for well-informed decision-making by utilizing Tableau's extensive computation capabilities."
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
                    High Scalability"
                        description="Our Tableau solutions, which are made to expand with your demands, provide responsiveness and agility whether you're working with tiny datasets or enormous amounts of data.."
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
                      Easy Data Comparisons"
                        description="Tableau makes comparisons easier to understand and makes it easier to see trends and patterns, enabling users to take swift, well-informed actions."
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

            <Typography variant="body2" sx={{ color: 'text.secondary', fontSize: "18px", fontFamily: 'sans-serif' }}>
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
