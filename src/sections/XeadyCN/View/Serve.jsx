import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';

import SvgColor from 'src/components/svg-color';

// ----------------------------------------------------------------------




const SERVICES = [
    {
        title: 'Healthcare',

        icon: "https://cdn-icons-png.flaticon.com/128/6512/6512351.png",
    },
    {
        title: 'Fintech',

        icon: "https://cdn-icons-png.flaticon.com/128/3186/3186767.png",
    },
    {
        title: ' eCommerce',

        icon: "https://cdn-icons-png.flaticon.com/128/9018/9018922.png",
    },
    {
        title: 'Lifestyle',

        icon: "https://cdn-icons-png.flaticon.com/128/36/36447.png",
    },
    {
        title: 'Food and Restaurants',

        icon: "https://cdn-icons-png.flaticon.com/128/562/562678.png",
    },
    {
        title: ' Blockchain',

        icon: "https://cdn-icons-png.flaticon.com/128/1349/1349937.png",
    },
    {
        title: 'Automobile',

        icon: "https://cdn-icons-png.flaticon.com/128/1514/1514322.png",
    },
    {
        title: 'Gaming and Sports',

        icon: "https://cdn-icons-png.flaticon.com/128/4163/4163679.png",


    },

];

// ----------------------------------------------------------------------

export default function Serve() {
    return (
        <Container
            sx={{
                textAlign: 'center',
                pt: { xs: 5, md: 10 },
                pb: { xs: 10, md: 15 },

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

                    </div>
                ))}
            </Box>
        </Container>
    );
}
