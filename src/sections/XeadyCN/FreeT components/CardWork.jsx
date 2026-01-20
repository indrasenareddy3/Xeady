import PropTypes from 'prop-types';

import Stack from '@mui/material/Stack';
import { alpha } from '@mui/material/styles';
import Grid from '@mui/material/Unstable_Grid2';
import Container from '@mui/material/Container';


// import Iconify from 'src/components/iconify';
// import TextMaxLine from 'src/components/text-max-line';
import { Typography } from '@mui/material';

import SvgColor from 'src/components/svg-color';


// ----------------------------------------------------------------------

export default function CardWork() {
    return (
        <Container
            sx={{
                py: { xs: 5, md: 8, marginTop: "-7rem", marginBottom: "4rem" },

            }}
        >


            <Grid container spacing={3}>
                <Grid xs={12} md={3}>
                    <BrandInfo
                        logo="https://cdn-icons-png.flaticon.com/128/1930/1930855.png"
                        name="Establish access, tools, and channels for communication. Call a kickoff meeting to ensure that project objectives and expectations are understood. "


                        sx={{ height: 1 }}
                    />
                </Grid>
                <Grid xs={12} md={3}>
                    <BrandInfo
                        logo="https://cdn-icons-png.flaticon.com/128/901/901163.png"
                        name="Assist the developers with a specific assignment while assessing their technical process, problem-solving skills, and the team fit. "


                        sx={{ height: 1 }}
                    />
                </Grid>
                <Grid xs={12} md={3}>
                    <BrandInfo
                        logo="https://cdn-icons-png.flaticon.com/128/8929/8929057.png"
                        name="To monitor your progress, use the tools for recording the work and hours completed. Regular updates provide the information and ensure transparency."

                        sx={{ height: 1 }}
                    />
                </Grid>
                <Grid xs={12} md={3}>
                    <BrandInfo
                        logo="https://cdn-icons-png.flaticon.com/128/3050/3050431.png"
                        name="Evaluate the developers' performance and fit with the team. Make suggestions, discuss any concerns, and decide whether to see the project through to completion."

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

            {/* <img src={logo} alt="logo" style={{ width: 48, height: 48, color: "orangered" }} /> */}
            <SvgColor
                src={logo}
                color="info"
                sx={{
                    width: 54,
                    height: 54,
                    mx: 'auto',
                    bgcolor: 'primary.main',
                }}
            />

            <Typography variant="body" sx={{ mt: 2, mb: 1, width: "200px", fontSize: "18px", fontFamily: "sans-serif"}}>
                {name}
            </Typography>

            {/* <TextMaxLine variant="body2" sx={{ color: 'text.secondary', fontSize: "17px" }}>
                {description}
            </TextMaxLine> */}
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
