import PropTypes from 'prop-types';

import Stack from '@mui/material/Stack';
import { alpha } from '@mui/material/styles';
import Grid from '@mui/material/Unstable_Grid2';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';




// ----------------------------------------------------------------------

export default function Deliver() {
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
                We Deliver Clean Code, Error Free, and Secure Web Applications
            </Typography>

            <Grid container spacing={3}>
                <Grid xs={12} md={4}>
                    <BrandInfo

                        description=" At Xeady, we take great pleasure in producing web apps of the highest caliber, guaranteeing a flawless user experience and going above and beyond for our clients with clean, error-free, and secure code."
                        path="#"
                        sx={{ height: 1 }}
                    />

                </Grid>

                <Grid xs={12} md={4}>
                    <BrandInfo

                        description="We develop clear code that is easy to read, maintain, and scale, which lowers defects and fosters better teamwork. We do this by utilizing modular design principles, descriptive variable names, and consistent indentation."
                        path="#"
                        sx={{ height: 1 }}
                    />

                </Grid>

                <Grid xs={12} md={4}>
                    <BrandInfo

                        description=" Our thorough testing and quality assurance procedures guarantee error-free code by employing sophisticated debugging tools, code reviews, manual and automated testing, and other techniques to find and address errors before they become problems."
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

            <Grid container spacing={3}>
                <Grid xs={12} md={4}>
                    <BrandInfo

                        description=" In order to guarantee compliance and security, we build secure code in accordance with industry-recognized standards and best practices, guarding against common vulnerabilities and carrying out frequent security audits and penetration tests."
                        path="#"
                        sx={{ height: 1 }}
                    />

                </Grid>

                <Grid xs={12} md={4}>
                    <BrandInfo

                        description=" Our strategy guarantees quicker development, lower maintenance costs, better user experience, stronger security, improved teamwork, and more scalability, giving our clients a competitive advantage."
                        path="#"
                        sx={{ height: 1 }}
                    />

                </Grid>

                <Grid xs={12} md={4}>
                    <BrandInfo

                        description=" We're dedicated to providing our clients with successful web apps that have clear, error-free, and secure code; we also want to establish enduring partnerships built on dependability and trust."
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


            sx={{
                p: 5,
                borderRadius: 2,

                border: (theme) => `solid 1px ${alpha(theme.palette.grey[500], 0.24)}`,
                ...sx,
            }}
            {...other}
        >
            {logo}

            <Typography variant="h6" sx={{ mt: 2, mb: 1 }}>
                {name}
            </Typography>

            <Typography variant="body2" sx={{ color: 'text.secondary', fontSize: "18px", fontFamily: "sans-serif", maxWidth: "600px" }}>
                {description}
            </Typography>

            {/* <Button
                component={RouterLink}
                href={path}
                color="inherit"
                endIcon={<Iconify icon="carbon:chevron-right" />}
                sx={{ mt: 5 }}
            >
                More Details
            </Button> */}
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
