import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';

import SvgColor from 'src/components/svg-color';

// ----------------------------------------------------------------------

const SERVICES = [
    {
        title: 'T&M (Time and Materials)',
        description: ' Flexible solutions that adjust to your needs and pace. ',
        icon: 'https://cdn-icons-png.flaticon.com/128/1584/1584808.png',
    },
    {
        title: 'Staff Augmentation',
        description: 'Enhance your group by incorporating smoothly. ',
        icon: 'https://cdn-icons-png.flaticon.com/128/13380/13380401.png',
    },
    {
        title: 'T&M with a cap',
        description: 'Controlled costs and infinite opportunities.. ',
        icon: '/assets/icons/ic_real_time.svg',
    },
    {
        title: 'Dedicated Team',
        description: 'Your path to achievement and your devoted group.',
        icon: 'https://cdn-icons-png.flaticon.com/128/1570/1570102.png',
    },

];

// ----------------------------------------------------------------------

export default function MarketingServicesInclude() {
    return (
        <Container
            sx={{
                textAlign: 'center',
                pt: { xs: 5, md: 10 },
                pb: { xs: 10, md: 15 },
                marginTop: "3rem"
            }}
        >
            <Typography variant="h2" sx={{ marginBottom: "5rem" }}>Our Engagement Models</Typography>

            {/* <Typography
                sx={{
                    mt: 3,
                    mx: 'auto',
                    maxWidth: 480,
                    color: 'text.secondary',
                    mb: { xs: 8, md: 10 },
                }}
            >
                Nunc nonummy metus. Donec elit libero, sodales nec, volutpat a, suscipit non, turpis.
            </Typography> */}

            <Box
                sx={{
                    rowGap: 8,
                    columnGap: 7.9,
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
                            color="info"
                            sx={{
                                width: 64,
                                height: 64,
                                mx: 'auto',
                                bgcolor: 'primary.main',
                            }}
                        />

                        <Typography variant="h5" sx={{ mt: 5, mb: 2 }}>
                            {value.title}
                        </Typography>

                        <Typography sx={{ color: 'text.secondary', fontFamily: "sans-serif", fontSize: "18px" }}> {value.description} </Typography>
                    </div>
                ))}
            </Box>
        </Container>
    );
}
