import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';

import SvgColor from 'src/components/svg-color';

// ----------------------------------------------------------------------

const LOGOS = [
    "https://cdn-icons-png.flaticon.com/128/2913/2913371.png",
    "https://cdn-icons-png.flaticon.com/128/3162/3162297.png",
    "https://cdn-icons-png.flaticon.com/128/1/1609.png",
    "https://cdn-icons-png.flaticon.com/128/2370/2370264.png",
    "https://cdn-icons-png.flaticon.com/128/11495/11495529.png",
    "https://cdn-icons-png.flaticon.com/128/11894/11894817.png",
    "https://cdn-icons-png.flaticon.com/128/9948/9948579.png",
    "https://cdn-icons-png.flaticon.com/128/183/183667.png"
]


const SERVICES = [
    {
        title: 'Sanity-check of the project requirements',
        description: 'Suspendisse enim turpis, dictum sed, iaculis a, condimentum nec, nisi. ',
        icon: LOGOS[0],
    },
    {
        title: 'Ballpark cost and duration of the project',
        description: 'Suspendisse enim turpis, dictum sed, iaculis a, condimentum nec, nisi. ',
        icon: LOGOS[7],
    },
    {
        title: 'Free detailed estimates',
        description: 'Suspendisse enim turpis, dictum sed, iaculis a, condimentum nec, nisi. ',
        icon: LOGOS[1],
    },
    {
        title: 'Tech stack recommendations',
        description: 'Suspendisse enim turpis, dictum sed, iaculis a, condimentum nec, nisi. ',
        icon: LOGOS[2],
    },
    {
        title: 'Breakdown in releases (in the "agile" style)',
        description: 'Suspendisse enim turpis, dictum sed, iaculis a, condimentum nec, nisi. ',
        icon: LOGOS[3],
    },
    {
        title: 'Development plan for the first release',
        description: 'Suspendisse enim turpis, dictum sed, iaculis a, condimentum nec, nisi. ',
        icon: LOGOS[4],
    },
    {
        title: 'Custom report',
        description: 'Suspendisse enim turpis, dictum sed, iaculis a, condimentum nec, nisi. ',
        icon: LOGOS[5],
    }, {
        title: 'Resumes of our handpicked developers',
        description: 'Suspendisse enim turpis, dictum sed, iaculis a, condimentum nec, nisi. ',
        icon: LOGOS[6],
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
            }}
        >
            <Typography variant="h2">You will get</Typography>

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
                    columnGap: 8,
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
