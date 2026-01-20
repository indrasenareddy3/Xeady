import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Unstable_Grid2';
import Typography from '@mui/material/Typography';
import { alpha, useTheme } from '@mui/material/styles';

import { useResponsive } from 'src/hooks/use-responsive';

import { bgGradient } from 'src/theme/css';

import Image from 'src/components/image';

// ----------------------------------------------------------------------

export default function HeadSection() {
    const theme = useTheme();

    const mdUp = useResponsive('up', 'md');

    return (
        <Box
            sx={{
                ...bgGradient({
                    color: alpha(theme.palette.grey[900], 0.8),
                    imgUrl: '/assets/background/overlay_2.jpg',
                }),
                py: 10,
            }}
        >
            <Container>
                <Grid container spacing={3} justifyContent="space-between" alignItems="center">
                    <Grid
                        xs={12}
                        md={6}
                        lg={5}
                        sx={{
                            color: 'common.white',
                            textAlign: { xs: 'center', md: 'left' },
                        }}
                    >


                        <Typography variant="h2">

                            Experience Customisable Technology Solutions with the Top 1% of IT Talent, Ensuring High-Quality Delivery

                        </Typography>



                        {/* <Typography sx={{ mt: 3, mb: 5, opacity: 0.72 }}>
              Donec mi odio, faucibus at, scelerisque quis, convallis in, nisi. Morbi mattis
              ullamcorper velit.
            </Typography> */}

                        <Button
                            variant="contained"
                            size="large"
                            color="primary"
                            href='/ContactUS'
                            sx={{ marginTop: "1.5rem" }}
                        >

                            BOOK A CALL
                        </Button>
                    </Grid>

                    {mdUp && (
                        <Grid xs={12} md={6} lg={5}>
                            <Image alt="recruitment" src="/assets/illustrations/illustration_recruitment.svg" />
                        </Grid>
                    )}
                </Grid>
            </Container>
        </Box>
    );
}
