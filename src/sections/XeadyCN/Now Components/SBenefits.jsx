import PropTypes from 'prop-types';

import Stack from '@mui/material/Stack';
import { alpha } from '@mui/material/styles';
import Grid from '@mui/material/Unstable_Grid2';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';

import SvgColor from 'src/components/svg-color';

// import EcommerceProductItemFeaturedByBrand from '../product/item/ecommerce-product-item-featured-by-brand';

// ----------------------------------------------------------------------

export default function SBenefits() {
    return (
        <Container
            sx={{
                py: { xs: 5, md: 8 },
                marginTop: "-5rem"
            }}
        >
            <Typography
                variant="h2"
                sx={{
                    mb: 8,
                    textAlign: "center",
                }}
            >
                ServiceNow Benefits We Offer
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
                        name="Workflow Automation"
                        description="Make your company processes more efficient by utilizing ServiceNow's robust workflow automation features. Boost operational efficiency by automating repetitive procedures, such as ticket management and approval processes."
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
                        Better Productivity"
                        description=" Utilize ServiceNow to increase teamwork and productivity throughout your company. Give your staff more autonomy and speedier decision-making by providing them with self-service portals and intuitive tools."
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
                        Multifold ROI"
                        description="Invest in ServiceNow and get a big return on your money. Minimize manual errors, cut down on operating expenses, and optimize service delivery to boost client happiness and company expansion."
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
                        Scalable Operation"
                        description="ServiceNow's scalable platform allows you to scale your operations with ease. Regardless of the size of your company, ServiceNow adjusts to meet your requirements, guaranteeing flexibility and agility in your operations."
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
