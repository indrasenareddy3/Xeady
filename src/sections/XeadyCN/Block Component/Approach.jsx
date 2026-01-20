import PropTypes from 'prop-types';

import Stack from '@mui/material/Stack';
import { alpha } from '@mui/material/styles';
import Grid from '@mui/material/Unstable_Grid2';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';

import Iconify from 'src/components/iconify';


// ----------------------------------------------------------------------

export default function Approach() {
    return (
        <Container
            sx={{
                py: { xs: 5, md: 8 },

            }}
        >

            <Stack spacing={2} sx={{ textAlign: "center", marginBottom: "3rem" }}>
                <Typography
                    variant="h2"

                >
                    Approaches to Blockchain
                </Typography>
                <Typography variant='body' sx={{ fontSize: "19px", fontFamily: "sans-serif", color: "text.secondary" }}>
                    Examining Blockchain Methods: From Open to Closed, Discover the Varying Techniques Advancing Decentralized Technology.
                </Typography>
            </Stack>

            <Grid container spacing={3}>
                <Grid xs={12} md={4}>
                    <BrandInfo
                        logo={<Iconify icon="material-symbols:public" width={55} sx={{color:"#ed5135"}} />}
                        name="Public"
                        description="Openness and inclusivity are key components of public blockchains, which function best in settings where user engagement is high. Every member is free to engage in proof-of-work procedures, verify records, and support mining operations here."
                        path="#"
                        sx={{ height: 1 }}
                    />
                </Grid>
                <Grid xs={12} md={4}>
                    <BrandInfo
                        logo={<Iconify icon="ic:round-private-connectivity" width={55} sx={{color:"#ed5135"}} />}
                        name="Private"
                        description="Private blockchains work well in situations where complete secrecy is necessary. They enhance security and privacy by limiting data access to only those participants who are relevant, guaranteeing that information is disclosed only to those who require it."
                        path="#"
                        sx={{ height: 1 }}
                    />
                </Grid>
                <Grid xs={12} md={4}>
                    <BrandInfo
                        logo={<Iconify icon="carbon:hybrid-networking-alt" width={55}  sx={{color:"#ed5135"}}/>}
                        name="Hybrid"
                        description="Hybrid blockchains offer unmatched flexibility by combining the best elements of public and private blockchains. Users can choose to keep information private or release it publicly when needed, which makes the ecosystem extremely flexible."
                        path="#"
                        sx={{ height: 1 }}
                    />
                </Grid>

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
            {logo}

            <Typography variant="h6" sx={{ mt: 2, mb: 1 }}>
                {name}
            </Typography>

            <Typography variant="body2" sx={{ color: 'text.secondary', fontSize: "18px", fontFamily: "sans-serif" }}>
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
