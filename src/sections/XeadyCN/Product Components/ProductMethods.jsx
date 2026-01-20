import PropTypes from 'prop-types';

import Stack from '@mui/material/Stack';
import { alpha } from '@mui/material/styles';
import Grid from '@mui/material/Unstable_Grid2';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';

import SvgColor from 'src/components/svg-color';



// ----------------------------------------------------------------------

export default function ProductMethods() {
    return (
        <Container
            sx={{
                py: { xs: 5, md: 8 },
                marginTop: "-5rem",
                marginBottom: "3rem"

            }}
        >
            <Stack sx={{ textAlign: 'center' }} spacing={2}>
                <Typography
                    variant="h2"

                >
                    Our Product Engineering Methodologies
                </Typography>

            </Stack><br /><br />
            <Stack spacing={3}>
                <Grid container spacing={3}>
                    <Grid xs={12} md={4}>
                        <BrandInfo
                            logo="https://cdn-icons-png.flaticon.com/128/15187/15187809.png"
                            name="Agile"
                            description=" Agile is a versatile, iterative method of developing new products. Throughout the development lifecycle, it places a high priority on client feedback, flexibility, and cooperation. Agile divides the project into manageable chunks called sprints which usually span one to four weeks. "
                            path="#"
                            sx={{ height: 1 }}
                        />
                    </Grid>
                    <Grid xs={12} md={4}>
                        <BrandInfo
                            logo="https://cdn-icons-png.flaticon.com/128/9608/9608932.png"
                            name="Waterfall"
                            description=" The conventional, linear method of developing new products is called waterfall. It is divided into phases that are sequential and reliant on the deliverables of the preceding phase. Gathering requirements, designing, implementing, testing, deploying, and maintaining the system are the usual stages. "
                            path="#"
                            sx={{ height: 1 }}
                        />
                    </Grid>

                    <Grid xs={12} md={4}>
                        <BrandInfo
                            logo="https://cdn-icons-png.flaticon.com/128/9405/9405333.png"
                            name="Scrum"
                            description="An agile framework called Scrum places a strong emphasis on accountability, teamwork, and iterative development. It breaks the project up into time-boxed iterations, or sprints, that span two to four weeks on average. Every sprint starts with planning and is followed by daily stand-up meetings to monitor development. "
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
            <SvgColor src={logo} sx={{ width: 48, height: 48 ,bgcolor:"primary.main"}} />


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
