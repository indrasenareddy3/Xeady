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
                Benefits You Get from Our UI/UX Designs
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
                        name="Better Reach"
                        description="Our designs prioritize user involvement to make sure your digital products appeal to a wide range of consumers. We help you connect and reach more users across a variety of platforms and devices by putting an emphasis on accessibility and user-friendly interfaces."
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
                        Increased Product Adoptions"
                        description=" We facilitate user comprehension, navigation, and enjoyment of your digital products through user-centric design. We increase adoption rates by making your offerings more user-friendly and satisfying, which encourages more people to adopt and use them."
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
                        Fault-free User Flows"
                        description="Seamless user flows across your digital products are guaranteed by our painstaking attention to detail. We produce a seamless and intuitive experience for users, minimizing errors and enhancing happiness, by removing friction points and improving interactions."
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
                        Cost & Time Savings"
                        description="Effective and efficient UI/UX designs simplify development procedures while also improving user experiences. We assist you in saving time and money by lowering the amount of rework, revisions, and user support requirements thereby increasing your profitability."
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
