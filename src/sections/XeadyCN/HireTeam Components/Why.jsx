import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';

import SvgColor from 'src/components/svg-color';

// ----------------------------------------------------------------------

const Images = [
    "https://cdn-icons-png.flaticon.com/128/6291/6291313.png",
    "https://cdn-icons-png.flaticon.com/128/12450/12450938.png",
    "https://cdn-icons-png.flaticon.com/128/5579/5579344.png",
    "https://cdn-icons-png.flaticon.com/128/7568/7568486.png",
    "https://cdn-icons-png.flaticon.com/128/9085/9085934.png",
    "https://cdn-icons-png.flaticon.com/128/6137/6137008.png",
    "https://cdn-icons-png.flaticon.com/128/5759/5759705.png",
    "https://cdn-icons-png.flaticon.com/128/6291/6291313.png",
    "https://cdn-icons-png.flaticon.com/128/10086/10086806.png",
]



const SERVICES = [
    {
        title: 'We Match Your Needs',
        description: 'Creating Solutions That Meet Your Specific Needs  ',
        icon: Images[7],
    },
    {
        title: 'You’re in control',
        description: 'Together with Us, Take Control of Your Trip ',
        icon: Images[1],
    },
    {
        title: ' Work with Experts',
        description: 'Work Together with Sector Leaders to Achieve the Best Outcomes  ',
        icon: Images[3],
    },
    {
        title: 'Hassle-free production',
        description: ' Production Solutions That Are Hassle-Free Are Here ',
        icon: Images[2],
    },
    {
        title: ' Low Attrition',
        description: 'Experience Low Attrition and Steady Performance  ',
        icon: Images[4],
    },
    {
        title: ' Zero Overheads',
        description: 'Seamless Success with No Overheads  ',
        icon: Images[8],
    },
    {
        title: '50% Cost reduction',
        description: 'Take Advantage of a 50% Cost Reduction for Maximum Efficiency.  ',
        icon: Images[5],
    },
    {
        title: 'ISO 27001 Information Security',
        description: 'Safeguard Your Information security certified by ISO 27001  ',
        icon: Images[6],
    },

];

// ----------------------------------------------------------------------

export default function Why() {
    return (
        <Container
            sx={{
                textAlign: 'center',
                pt: { xs: 5, md: 10 },
                pb: { xs: 10, md: 15 },
                marginTop: "-6rem"
            }}
        >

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

                        <Typography sx={{ color: 'text.secondary', fontFamily: 'sans-serif', fontSize: "19px" }}> {value.description} </Typography>
                    </div>
                ))}
            </Box>
        </Container>
    );
}
