import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';

import SvgColor from 'src/components/svg-color';

// ----------------------------------------------------------------------

const SERVICES = [
    {
        title: 'Web Applications ',

        icon: 'https://cdn-icons-png.flaticon.com/128/8004/8004045.png',
    },
    {
        title: 'SaaS Applications',

        icon: 'https://cdn-icons-png.flaticon.com/128/4940/4940786.png',
    },
    {
        title: 'Blockchain',

        icon: 'https://cdn-icons-png.flaticon.com/128/2152/2152349.png',
    },
    {
        title: 'Mobile Apps',

        icon: 'https://cdn-icons-png.flaticon.com/128/1085/1085828.png',
    },
    {
        title: 'Business Applications',

        icon: 'https://cdn-icons-png.flaticon.com/128/942/942803.png',
    },
    {
        title: 'AI',

        icon: 'https://cdn-icons-png.flaticon.com/128/10644/10644631.png',
    },

];

// ----------------------------------------------------------------------

export default function UIFor() {
    return (
        <Container
            sx={{
                textAlign: 'center',
                pt: { xs: 5, md: 10 },
                pb: { xs: 10, md: 15 },
            }}
        >
            <Typography variant="h2">We do UI/UX for</Typography>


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
