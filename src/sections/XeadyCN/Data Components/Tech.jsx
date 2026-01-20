import PropTypes from 'prop-types';

import Stack from '@mui/material/Stack';
import { alpha } from '@mui/material/styles';
import Grid from '@mui/material/Unstable_Grid2';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';




// ----------------------------------------------------------------------

export default function Tech() {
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
                Data Analysis Techniques We Adopt
            </Typography>
            <Stack spacing={3}>
                <Grid container spacing={3}>
                    <Grid xs={12} md={4}>
                        <BrandInfo

                            name="Statistical Analysis"
                            description=" Examining and summarizing data using statistical techniques, such as correlation, central tendency, dispersion, and hypothesis testing. "
                            path="#"
                            sx={{ height: 1 }}
                        />
                    </Grid>
                    <Grid xs={12} md={4}>
                        <BrandInfo

                            name="Diagnostic Analysis"
                            description=" Finding trends and patterns in data to identify underlying problems or patterns; this is frequently done through root cause analysis and exploratory data analysis. "
                            path="#"
                            sx={{ height: 1 }}
                        />
                    </Grid>


                </Grid>

                <Grid container spacing={3}>
                    <Grid xs={12} md={4}>
                        <BrandInfo

                            name="Predictive Analysis"
                            description=" Predicting future trends or outcomes using machine learning algorithms and predictive modeling approaches based on past data patterns. "
                            path="#"
                            sx={{ height: 1 }}
                        />
                    </Grid>
                    <Grid xs={12} md={4}>
                        <BrandInfo

                            name="Prescriptive Analysis"
                            description=" Extending beyond forecasting to offer practical suggestions or decision assistance, use simulation and optimization methods to ascertain the optimal path of action considering diverse limitations and goals. "
                            path="#"
                            sx={{ height: 1 }}
                        />
                    </Grid>


                </Grid>

                <Grid container>
                    <Grid xs={12} md={8}>
                        <Typography variant='h2'>
                            Unlocking Insights: Our Data Analysis Techniques Illuminate Opportunities and Drive Strategic Decision-Making
                        </Typography>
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
