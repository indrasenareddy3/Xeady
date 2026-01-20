import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';

import SvgColor from 'src/components/svg-color';

// ----------------------------------------------------------------------

const SERVICES = [
    {
        title: 'Websites ',

        icon: 'https://cdn-icons-png.flaticon.com/128/8004/8004045.png',
    },
    {
        title: 'Web Applications',

        icon: 'https://cdn-icons-png.flaticon.com/128/977/977597.png',
    },
    {
        title: 'Mobile Applications',

        icon: 'https://cdn-icons-png.flaticon.com/128/3254/3254935.png',
    },
    {
        title: 'Desktop Applications',

        icon: 'https://cdn-icons-png.flaticon.com/128/9614/9614631.png',
    },
    {
        title: 'eCommerce',

        icon: 'https://cdn-icons-png.flaticon.com/128/679/679746.png',
    },
    {
        title: 'SaaS/Multi-Tenant',

        icon: 'https://cdn-icons-png.flaticon.com/128/4940/4940786.png',
    },
    {
        title: 'Enterprise/Client-Server',

        icon: 'https://cdn-icons-png.flaticon.com/128/4547/4547243.png',
    },

    {
        title: 'APIs/Web Services',

        icon: 'https://cdn-icons-png.flaticon.com/128/12936/12936282.png',
    },


];

// ----------------------------------------------------------------------

export default function WeTest() {
    return (
        <Container
            sx={{
                textAlign: 'center',
                pt: { xs: 5, md: 10 },
                pb: { xs: 10, md: 15 },

            }}
        >
            <Typography variant="h2">What We Test</Typography>
            <br />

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
                    marginTop: "3rem"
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

                        {/* <Typography sx={{ color: 'text.secondary' }}> {value.description} </Typography> */}
                    </div>
                ))}
            </Box>
        </Container>
    );
}
