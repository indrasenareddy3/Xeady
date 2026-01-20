import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';

import SvgColor from 'src/components/svg-color';

// ----------------------------------------------------------------------

const SERVICES = [
    {
        title: '700',
        description: ' Official remote working team members ',
        icon: 'https://cdn-icons-png.flaticon.com/128/2636/2636184.png',
    },
    {
        title: '16',
        description: ' States where we perform our jobs ',
        icon: 'https://cdn-icons-png.flaticon.com/128/855/855003.png',
    },
    {
        title: '03',
        description: 'Countries where we perform our work. ',
        icon: 'https://cdn-icons-png.flaticon.com/128/4207/4207230.png',
    },
    {
        title: '69%',
        description: ' Members who are fluent in three languages ',
        icon: 'https://cdn-icons-png.flaticon.com/128/921/921424.png',
    },
    {
        title: '40/60',
        description: 'The female/male ratio of our team members',
        icon: 'https://cdn-icons-png.flaticon.com/128/2517/2517449.png',
    },
    {
        title: '83%',
        description: ' Employees securing engineering and Equivalent Degrees ',
        icon: 'https://cdn-icons-png.flaticon.com/128/6016/6016261.png',
    },
];

// ----------------------------------------------------------------------

export default function KeyFeau() {
    return (
        <Container
            sx={{
                textAlign: 'center',
                pt: { xs: 5, md: 10 },
                pb: { xs: 10, md: 15 },
            }}
        >
            <Typography variant="h2">Key Figures</Typography>

            <Typography
                sx={{
                    mt: 3,
                    mx: 'auto',
                    fontSize: "19px",
                    color: 'text.secondary',
                    mb: { xs: 8, md: 10 },
                    fontFamily: 'sans-serif'
                }}
            >
 Our Key Performance Indicators Show Our Business Performance and the Way We Use Data to Inform Strategic Decision-Making that Further Helps You Reach Your Objectives.            </Typography>

            <Box
                sx={{
                    rowGap: 5,
                    columnGap: 7,
                    display: 'grid',
                    gridTemplateColumns: {
                        xs: 'repeat(1, 1fr)',
                        sm: 'repeat(2, 1fr)',
                        md: 'repeat(3, 1fr)',
                    },
                    padding: "4rem",
                    marginTop: "-5rem"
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

                        <Typography variant="h3" sx={{ mt: 5, mb: 2 }}>
                            {value.title}
                        </Typography>

                        <Typography sx={{ fontSize: "19px" }} > <b> {value.description} </b> </Typography>
                    </div>
                ))}
            </Box>
        </Container>
    );
}
