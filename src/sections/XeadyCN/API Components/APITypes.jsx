import PropTypes from 'prop-types';

import Stack from '@mui/material/Stack';
import { alpha } from '@mui/material/styles';
import Grid from '@mui/material/Unstable_Grid2';
import Container from '@mui/material/Container';


// import Iconify from 'src/components/iconify';
// import TextMaxLine from 'src/components/text-max-line';
import { Typography } from '@mui/material';


// ----------------------------------------------------------------------

export default function APITypes() {
    return (
        <Container
            sx={{
                py: { xs: 5, md: 8 },
                marginBottom: "4rem"

            }}
        >
            <Stack sx={{ textAlign: "center" }} spacing={2}>
                <Typography variant='h2'>
                    Types of API We Develop
                </Typography>
                <Typography variant='body' sx={{ fontSize: "19px", fontFamily: "sans-serif", color: "text.secondary" }}>
                    Explore the Versatility: Discover the Range of APIs We Offer
                </Typography>
            </Stack><br /><br />

            <Grid container spacing={3}>
                <Grid xs={12} md={3}>
                    <BrandInfo
                        name="Public APIs"
                        description="Open-access, allowing third-party developers to incorporate the features into their apps, encouraging cooperation and the  ecosystem expansion."

                        sx={{ height: 1 }}
                    />
                </Grid>
                <Grid xs={12} md={3}>
                    <BrandInfo
                        name="Partner APIs"
                        description="Limited to reliable partners, encouraging cooperative projects and guaranteeing safe communication and data exchange between businesses."

                        sx={{ height: 1 }}
                    />
                </Grid>
                <Grid xs={12} md={3}>
                    <BrandInfo
                        name="Internal APIs"
                        description="Streamline workflows and increase efficiency inside enterprises by using it for effective data sharing  between various departments or systems."

                        sx={{ height: 1 }}
                    />
                </Grid>
                <Grid xs={12} md={3}>
                    <BrandInfo
                        name="Composite APIs"
                        description="One interface can be used to combine several APIs or services, making integration easier and improving usability for both developers and consumers."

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

                border: (theme) => `solid 1px ${alpha(theme.palette.grey[500], 0.24)}`,
                ...sx,
            }}
            {...other}
        >

            {/* <img src={logo} alt="logo" style={{ width: 48, height: 48, color: "orangered" }} /> */}
            {/* <SvgColor
                src={logo}
                color="info"
                sx={{
                    width: 54,
                    height: 54,
                    mx: 'auto',
                    bgcolor: 'primary.main',
                }}
            /> */}

            <Typography variant="h4" sx={{ mt: 2, mb: 1, textAlign: "center" }}>
                {name}
            </Typography>

            <Typography variant="body2" sx={{ color: 'text.secondary', fontSize: "17px", width: "240px", textAlign: "center" }}>
                {description}
            </Typography>
            {/* 
            <Button
                component={RouterLink}
                href={path}
                color="inherit"
                endIcon={<Iconify icon="carbon:chevron-right" />}
                sx={{ mt: 5 }}
            >
                More Details
            </Button> */}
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
