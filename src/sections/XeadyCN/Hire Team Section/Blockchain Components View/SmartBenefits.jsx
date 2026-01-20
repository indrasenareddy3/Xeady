import PropTypes from 'prop-types';

import Stack from '@mui/material/Stack';
import { alpha } from '@mui/material/styles';
import Grid from '@mui/material/Unstable_Grid2';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';

import SvgColor from 'src/components/svg-color';



// ----------------------------------------------------------------------

export default function SmartBenefits() {
    return (
        <Container
            sx={{
                py: { xs: 5, md: 8 },
                marginBottom: "3rem"

            }}
        >
            <Stack sx={{ textAlign: 'center' }} spacing={2}>
                <Typography
                    variant="h2"

                >
                    Benefits You&apos;ll Get from Our Smart Contracts
                </Typography>

            </Stack><br /><br />
            <Stack spacing={3}>
                <Grid container spacing={3}>
                    <Grid xs={12} md={4}>
                        <BrandInfo
                            logo="https://cdn-icons-png.flaticon.com/128/15187/15187809.png"
                            name="Secure and Tamper-proof"
                            description=" By utilizing blockchain technology, our smart contracts guarantee the security and immutability of your transactions, averting unwanted modifications and lowering fraud. "
                            path="#"
                            sx={{ height: 1 }}
                        />
                    </Grid>
                    <Grid xs={12} md={4}>
                        <BrandInfo
                            logo="https://cdn-icons-png.flaticon.com/128/9608/9608932.png"
                            name="Upgradable"
                            description=" Our smart contracts are made to be flexible and can be readily updated to meet changing needs. This guarantees their long-term usefulness and adherence to changing standards. "
                            path="#"
                            sx={{ height: 1 }}
                        />
                    </Grid>

                    <Grid xs={12} md={4}>
                        <BrandInfo
                            logo="https://cdn-icons-png.flaticon.com/128/9405/9405333.png"
                            name="Self-verifying"
                            description=" Our smart contracts have automated verification methods that ensure that all requirements are met before execution, eliminating need of middlemen and increasing efficiency. "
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
            <SvgColor src={logo} sx={{ width: 68, height: 68, bgcolor: "primary.main" }} />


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
