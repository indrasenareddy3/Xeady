import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';

import SvgColor from 'src/components/svg-color';

// ----------------------------------------------------------------------

const SERVICES = [
    {
        title: 'Gaming',

        icon: 'https://cdn-icons-png.flaticon.com/128/2043/2043061.png',
    },
    {
        title: 'Fintech',

        icon: 'https://cdn-icons-png.flaticon.com/128/1797/1797588.png',
    },
    {
        title: 'SaaS',

        icon: 'https://cdn-icons-png.flaticon.com/128/14648/14648620.png',
    },
    {
        title: 'Geospatial',

        icon: 'https://cdn-icons-png.flaticon.com/128/2907/2907972.png',
    },
    {
        title: 'Healthcare',

        icon: 'https://cdn-icons-png.flaticon.com/128/12061/12061179.png',
    },
    {
        title: 'eCommerce',

        icon: 'https://cdn-icons-png.flaticon.com/128/9931/9931246.png',
    },
    {
        title: 'Logistics',

        icon: 'https://cdn-icons-png.flaticon.com/128/4363/4363531.png',
    },
    {
        title: 'eLearning',

        icon: 'https://cdn-icons-png.flaticon.com/128/2436/2436805.png',
    },
    {
        title: 'Energy',

        icon: 'https://cdn-icons-png.flaticon.com/128/3103/3103468.png',
    },
    {
        title: 'Oil & Gas',

        icon: 'https://cdn-icons-png.flaticon.com/128/2979/2979695.png',
    },
];

// ----------------------------------------------------------------------

export default function TabServe() {
    return (
        <Container
            sx={{
                textAlign: 'center',
                pt: { xs: 5, md: 10 },
                pb: { xs: 10, md: 15 },
                marginTop: '-3rem'
            }}
        >
            <Typography variant="h2">Industries We Serve</Typography>

            <Typography
                sx={{
                    mt: 3,
                    mx: 'auto',
                    maxWidth: 480,
                    color: 'text.secondary',
                    mb: { xs: 8, md: 10 },
                }}
            >
                Transforming industries with innovative solutions
            </Typography>

            <Box
                sx={{
                    rowGap: 8,
                    columnGap: 10,
                    display: 'grid',
                    gridTemplateColumns: {
                        xs: 'repeat(1, 1fr)',
                        sm: 'repeat(2, 1fr)',
                        md: 'repeat(5, 1fr)',
                    },
                }}
            >
                {SERVICES.map((value) => (
                    <div key={value.title}>
                        <SvgColor
                            src={value.icon}
                            alt='logos'
                            color="info"
                            sx={{
                                width: 64,
                                height: 64,
                                color: "primary.main"

                            }}

                        />

                        <Typography variant="h5" sx={{ mt: 5, mb: 2 }}>
                            {value.title}
                        </Typography>

                        <Typography sx={{ color: 'text.secondary' }}> {value.description} </Typography>
                    </div>
                ))}
            </Box>
        </Container>
    );
}
