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
        title: 'Reliable Service',
        description: 'We provide constant, trustworthy help, so you can rely on us.  ',
        icon: Images[7],
    },
    {
        title: 'Trusted by People Like You',
        description: 'Become one of the many pleased customers who trust us.  ',
        icon: "https://cdn-icons-png.flaticon.com/128/4371/4371345.png",
    },
    {
        title: ' Hire Experts',
        description: 'We have seasoned experts in their domains on our team.  ',
        icon: Images[3],
    },
    {
        title: 'Modern Setup',
        description: 'We use cutting-edge tools for efficient service. ',
        icon: "https://cdn-icons-png.flaticon.com/128/3887/3887067.png",
    },
    {
        title: ' AI-Driven',
        description: 'Our AI-driven methodology guarantees intelligent, customized outcomes.  ',
        icon: "https://cdn-icons-png.flaticon.com/128/15917/15917139.png",
    },
    {
        title: 'Save up to 50%',
        description: 'Take advantage of our affordable prices and save up to 50%. ',
        icon: Images[8],
    },
    {
        title: 'Zero Overheads',
        description: 'Say goodbye to managing extra costs,we handle everything. ',
        icon: "https://cdn-icons-png.flaticon.com/128/9267/9267564.png",
    },
    {
        title: 'Low Attrition',
        description: 'Enjoy the stability and high-quality service that come with our team dedication to long- term partnerships.  ',
        icon: Images[4],
    },


];

// ----------------------------------------------------------------------

export default function WhyRe() {
    return (
        <Container
            sx={{
                textAlign: 'center',
                pt: { xs: 5, md: 10 },
                pb: { xs: 10, md: 15 },
                marginTop: "-4rem"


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
