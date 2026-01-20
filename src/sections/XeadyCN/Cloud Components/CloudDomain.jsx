import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';

import SvgColor from 'src/components/svg-color';

// ----------------------------------------------------------------------

const SERVICES = [
    {
        title: 'EdTech',

        icon: 'https://cdn-icons-png.flaticon.com/128/10428/10428527.png',
    },
    {
        title: 'Fintech',

        icon: 'https://cdn-icons-png.flaticon.com/128/3186/3186767.png',
    },
    {
        title: 'Healthtech',

        icon: 'https://cdn-icons-png.flaticon.com/128/6512/6512351.png',
    },
    {
        title: 'Manufacturing',

        icon: 'https://cdn-icons-png.flaticon.com/128/1433/1433114.png',
    },
    {
        title: 'Real Estate',

        icon: 'https://cdn-icons-png.flaticon.com/128/2238/2238332.png',
    },
    {
        title: 'Cyber Security',

        icon: 'https://cdn-icons-png.flaticon.com/128/1797/1797588.png',
    },
    {
        title: 'Data Science',

        icon: 'https://cdn-icons-png.flaticon.com/128/1449/1449158.png',
    },
    {
        title: 'Logistics',

        icon: 'https://cdn-icons-png.flaticon.com/128/4363/4363531.png',
    },
    {
        title: 'Retail',

        icon: 'https://cdn-icons-png.flaticon.com/128/1198/1198412.png',
    },
    {
        title: 'Hospitality',

        icon: 'https://cdn-icons-png.flaticon.com/128/8171/8171654.png',
    },
    {
        title: 'SaaS',

        icon: 'https://cdn-icons-png.flaticon.com/128/4940/4940786.png',
    },
    {
        title: 'Media & Entertainmenty',

        icon: 'https://cdn-icons-png.flaticon.com/128/2065/2065064.png',
    },
];

// ----------------------------------------------------------------------

export default function CloudDomain() {
    return (
        <Container
            sx={{
                textAlign: 'center',
                pt: { xs: 5, md: 10 },
                pb: { xs: 10, md: 15 },
            }}
        >
            <Typography variant="h2">Domain Areas We Serve</Typography>

            <Typography
                sx={{
                    mt: 3,
                    mx: 'auto',
                    maxWidth: 480,
                    color: 'text.secondary',
                    mb: { xs: 8, md: 10 },
                }}
            >
                Our solutions span industries, from healthcare and finance to retail and education, allowing us to craft solutions that are specifically tailored for each one.
            </Typography>

            <Box
                sx={{
                    rowGap: 8,
                    columnGap: 10,
                    display: 'grid',
                    gridTemplateColumns: {
                        xs: 'repeat(1, 1fr)',
                        sm: 'repeat(2, 1fr)',
                        md: 'repeat(6, 1fr)',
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
