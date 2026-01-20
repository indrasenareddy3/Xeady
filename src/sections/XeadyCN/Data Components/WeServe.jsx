import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';

import SvgColor from 'src/components/svg-color';

// ----------------------------------------------------------------------

const SERVICES = [
    {
        title: 'Automotive',

        icon: 'https://cdn-icons-png.flaticon.com/128/2043/2043061.png',
    },
    {
        title: 'Cyber Security',

        icon: 'https://cdn-icons-png.flaticon.com/128/1797/1797588.png',
    },
    {
        title: 'Web Scraping',

        icon: 'https://cdn-icons-png.flaticon.com/128/14648/14648620.png',
    },
    {
        title: 'Marketing',

        icon: 'https://cdn-icons-png.flaticon.com/128/2907/2907972.png',
    },
    {
        title: 'IT Infrastructure',

        icon: 'https://cdn-icons-png.flaticon.com/128/12061/12061179.png',
    },
    {
        title: 'eCommerce',

        icon: 'https://cdn-icons-png.flaticon.com/128/9931/9931246.png',
    },
];

// ----------------------------------------------------------------------

export default function WeServe() {
    return (
        <Container
            sx={{
                textAlign: 'center',
                pt: { xs: 5, md: 10 },
                pb: { xs: 10, md: 15 },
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
                Our Expertise Spanning Multiple Industries, From Automotive to Marketing, eCommerce, and More
            </Typography>

            <Box
                sx={{
                    rowGap: 8,
                    columnGap: 10,
                    display: 'grid',
                    gridTemplateColumns: {
                        xs: 'repeat(1, 1fr)',
                        sm: 'repeat(2, 1fr)',
                        md: 'repeat(3, 1fr)',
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
