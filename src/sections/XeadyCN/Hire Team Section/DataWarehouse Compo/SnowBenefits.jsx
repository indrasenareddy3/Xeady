import PropTypes from 'prop-types';

import Stack from '@mui/material/Stack';
import { alpha } from '@mui/material/styles';
import Grid from '@mui/material/Unstable_Grid2';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';




// ----------------------------------------------------------------------

export default function SnowBenefits() {
    return (
        <Container
            sx={{
                py: { xs: 5, md: 8 },
                marginTop: "-7rem",
                marginBottom: "4rem"
            }}
        >
            <Typography
                variant="h2"
                sx={{
                    mb: 8,
                    textAlign: 'center'
                }}
            >
                Snowflake Benefits You&apos;ll Get
            </Typography>
            <Stack spacing={3}>
                <Grid container spacing={3}>
                    <Grid xs={12} md={6}>
                        <BrandInfo

                            name="Not merely your vendors but partners"
                            description=" Beyond just being a vendor, Snowflake provides excellent support, tailored solutions, and platform updates that are driven by user feedback."
                            path="#"
                            sx={{ height: 1 }}
                        />
                    </Grid>
                    <Grid xs={12} md={6}>
                        <BrandInfo

                            name="Doubled up power"
                            description=" Their design separates storage from computation to increase efficiency. This lets you pay for what you need and scale resources independently. Faster query performance is guaranteed via sophisticated optimization."
                            path="#"
                            sx={{ height: 1 }}
                        />
                    </Grid>


                </Grid>

                <Grid container spacing={3}>
                    <Grid xs={12} md={6}>
                        <BrandInfo

                            name="Strategic approach"
                            description="Snowflake maintains strong security and compliance while facilitating safe data sharing and integrating different data formats into a single platform for thorough analytics. "
                            path="#"
                            sx={{ height: 1 }}
                        />
                    </Grid>
                    <Grid xs={12} md={6}>
                        <BrandInfo

                            name="Usage-based pricing"
                            description=" Snowflake offers a cost-effective solution that only charges for the resources you really use. With thorough usage information, you can control expenses and scale as needed."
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
            {/* {logo} */}

            <Typography variant="h4" sx={{ mt: 2, mb: 1 }}>
                {name}
            </Typography>

            <Typography variant="body2" sx={{ color: 'text.secondary', fontFamily: "sans-serif", fontSize: "17px" }}>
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
