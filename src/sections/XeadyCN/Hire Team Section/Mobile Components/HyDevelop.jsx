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
        title: 'Business',
        icon: "https://cdn-icons-png.flaticon.com/128/639/639394.png",
    },
    {
        title: 'LifeStyle',
        icon: "https://cdn-icons-png.flaticon.com/128/4939/4939498.png",
    },
    {
        title: ' Education',
        icon: "https://cdn-icons-png.flaticon.com/128/10428/10428527.png",
    },
    {
        title: 'Social Networking',
        icon: "https://cdn-icons-png.flaticon.com/128/2065/2065064.png",
    },
    {
        title: ' Games',
        icon: "https://cdn-icons-png.flaticon.com/128/3351/3351767.png",
    },
    {
        title: 'Travel',
        icon: "https://cdn-icons-png.flaticon.com/128/761/761488.png",
    },
    {
        title: 'Media and entertainment',
        icon: "https://cdn-icons-png.flaticon.com/128/2451/2451949.png",
    },
    {
        title: 'Utilities',
        icon: "https://cdn-icons-png.flaticon.com/128/13063/13063258.png",
    },
    {
        title: 'Shopping',
        icon: "https://cdn-icons-png.flaticon.com/128/2662/2662503.png",
    },
    {
        title: 'Weather',
        icon: "https://cdn-icons-png.flaticon.com/128/3406/3406977.png",
    },


];

// ----------------------------------------------------------------------

export default function HyDevelop() {
    return (
        <Container
            sx={{
                textAlign: 'center',
                pt: { xs: 5, md: 10 },
                pb: { xs: 10, md: 15 },
                marginTop: "-5rem"

            }}
        >
            <Typography variant="h2" sx={{ marginBottom: "5rem" }}>We Develop Hybrid Apps For</Typography>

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
                        md: 'repeat(5, 1fr)',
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
