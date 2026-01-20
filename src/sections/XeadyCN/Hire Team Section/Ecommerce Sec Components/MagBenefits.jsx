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
        title: 'Transparent & reliable service',
        description: 'Efficient progress and project satisfaction are guaranteed by transparent communication. ',
        icon: "https://cdn-icons-png.flaticon.com/128/593/593369.png",
    },
    {
        title: 'Client trust',
        description: 'Quick delivery and long-lasting client confidence are attributes of seasoned developers. ',
        icon: "https://cdn-icons-png.flaticon.com/128/2131/2131747.png",
    },
    {
        title: ' Experienced developers',
        description: 'Deep platform expertise provides effective and efficient solutions to challenging problems. ',
        icon: "https://cdn-icons-png.flaticon.com/128/3242/3242120.png",
    },
    {
        title: 'Robust & scalable solutions',
        description: 'Growth is managed by solutions, which also preserve user experience and performance.  ',
        icon: "https://cdn-icons-png.flaticon.com/128/15569/15569981.png",
    },
    {
        title: ' Modern set up',
        description: 'Modern features and technology improve security and functionality. ',
        icon: "https://cdn-icons-png.flaticon.com/128/826/826022.png",
    },
    {
        title: 'AI-driven workflow',
        description: 'Processes are streamlined using artificial intelligence, increasing productivity and revenue.  ',
        icon: "https://cdn-icons-png.flaticon.com/128/10748/10748210.png",
    },
    {
        title: 'Aligned project management',
        description: 'Cutting-edge tools ensure that the project is punctual, well-organized, and on course. ',
        icon: "https://cdn-icons-png.flaticon.com/128/15710/15710592.png",
    },
    {
        title: 'Save up to 50%',
        description: 'By cutting expenses, outsourcing frees up resources for other uses.  ',
        icon: "https://cdn-icons-png.flaticon.com/128/1655/1655124.png",
    },


];

// ----------------------------------------------------------------------

export default function MagBenefits() {
    return (
        <Container
            sx={{
                textAlign: 'center',
                pt: { xs: 5, md: 10 },
                pb: { xs: 10, md: 15 },

            }}
        >
            <Typography variant="h2" sx={{ marginBottom: "5rem" }}>Benefits of hiring Magento Developers</Typography>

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
