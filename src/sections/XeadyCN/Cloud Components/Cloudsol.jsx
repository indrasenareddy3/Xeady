import PropTypes from 'prop-types';

import Stack from '@mui/material/Stack';
import { alpha } from '@mui/material/styles';
import Grid from '@mui/material/Unstable_Grid2';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';




// ----------------------------------------------------------------------

export default function Cloudsol() {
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
                Our “As-a-Service” Solutions
            </Typography>
            <Stack spacing={3}>
                <Grid container spacing={3}>
                    <Grid xs={12} md={4}>
                        <BrandInfo

                            name="IaaS (Infrastructure-as-a-Service)"
                            description=" Unlock scalable infrastructure options that maximize flexibility and save upfront expenses by enabling on-demand access to networking, storage, and processing power. "
                            path="#"
                            sx={{ height: 1 }}
                        />
                    </Grid>
                    <Grid xs={12} md={4}>
                        <BrandInfo

                            name="PaaS (Platform-as-a-Service)"
                            description="PaaS, gives your company the freedom to grow and innovate using platforms that are scalable and adaptable to your specific requirements. "
                            path="#"
                            sx={{ height: 1 }}
                        />
                    </Grid>

                    <Grid xs={12} md={4}>
                        <BrandInfo

                            name="SaaS (Software-as-a-Service)"
                            description=" Get ready-to-use software programs housed on the cloud, which ensure seamless upgrades and accessibility from any device while removing the need for installation and maintenance. "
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

            <Typography variant="body2" sx={{ color: 'text.secondary', fontFamily: "sans-serif", fontSize: "18px" }}>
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
