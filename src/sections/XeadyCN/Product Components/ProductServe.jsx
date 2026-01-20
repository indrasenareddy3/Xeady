import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';

import SvgColor from 'src/components/svg-color';

// ----------------------------------------------------------------------

const SERVICES = [
    {
        title: 'Startups',

        icon: 'https://cdn-icons-png.flaticon.com/128/2756/2756983.png',
    },
    {
        title: 'Fintech',

        icon: 'https://cdn-icons-png.flaticon.com/128/1472/1472622.png',
    },
    {
        title: 'HealthTech',

        icon: 'https://cdn-icons-png.flaticon.com/128/687/687529.png',
    },
    {
        title: 'Edtech',

        icon: 'https://cdn-icons-png.flaticon.com/128/3197/3197944.png',
    },
    {
        title: 'Energy',

        icon: 'https://cdn-icons-png.flaticon.com/128/2731/2731634.png',
    },
    {
        title: 'Law',

        icon: 'https://cdn-icons-png.flaticon.com/128/924/924954.png',
    },
    {
        title: 'eCommerce',

        icon: 'https://cdn-icons-png.flaticon.com/128/2897/2897867.png',
    },
    {
        title: 'Cyber Security',

        icon: 'https://cdn-icons-png.flaticon.com/128/7827/7827955.png',
    },
];

// ----------------------------------------------------------------------

export default function ProductServe() {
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
                    fontSize: "18px"
                }}
            >
                Our unwavering dedication to excellence empowers innovation across a wide range of industries.
            </Typography>

            <Box
                sx={{
                    rowGap: 8,
                    columnGap: 10,
                    display: 'grid',
                    gridTemplateColumns: {
                        xs: 'repeat(1, 1fr)',
                        sm: 'repeat(2, 1fr)',
                        md: 'repeat(4, 1fr)',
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
