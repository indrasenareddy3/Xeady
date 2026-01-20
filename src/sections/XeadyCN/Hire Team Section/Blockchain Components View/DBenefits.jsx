import PropTypes from 'prop-types';

import Stack from '@mui/material/Stack';
import { alpha } from '@mui/material/styles';
import Grid from '@mui/material/Unstable_Grid2';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';




// ----------------------------------------------------------------------

export default function DBenefits() {
    return (
        <Container
            sx={{
                py: { xs: 5, md: 8 },
                marginTop: "-4rem"
            }}
        >
            <Typography
                variant="h2"
                sx={{
                    mb: 8,
                    textAlign: 'center'
                }}
            >
                Benefits of dApp Development
            </Typography>
            <Stack spacing={3}>
                <Grid container spacing={3}>
                    <Grid xs={12} md={4}>
                        <BrandInfo

                            name="Automation"
                            description=" By using smart contracts to automate procedures, dApps eliminate the need for middlemen and guarantee the quick, error-free completion of transactions."
                            path="#"
                            sx={{ height: 1 }}
                        />
                    </Grid>
                    <Grid xs={12} md={4}>
                        <BrandInfo

                            name="Transparency"
                            description=" Since every activity and transaction on a dApp is documented on the blockchain, there is total transparency, and data auditing is made simple."
                            path="#"
                            sx={{ height: 1 }}
                        />
                    </Grid>


                </Grid>

                <Grid container spacing={3}>
                    <Grid xs={12} md={4}>
                        <BrandInfo

                            name="Privacy"
                            description="Better privacy features can be provided by dApps, giving users control over their data and the ability to remain anonymous when using the app."
                            path="#"
                            sx={{ height: 1 }}
                        />
                    </Grid>
                    <Grid xs={12} md={4}>
                        <BrandInfo

                            name="Autonomy"
                            description=" Once deployed, decentralized apps function autonomously, ensuring consistent application of smart contract rules without human intervention. "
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
