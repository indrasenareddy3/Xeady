import { NavLink } from 'react-router-dom';

import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';

import SvgColor from 'src/components/svg-color';

// ----------------------------------------------------------------------

const SERVICES = [
 
    {
        title2: 'Custom Software Development',

        icon: 'https://cdn-icons-png.flaticon.com/128/12371/12371842.png',
    },
    {
        title3: 'Mobile App Development',

        icon: 'https://cdn-icons-png.flaticon.com/128/7075/7075373.png',
    },
    {
        title4: 'Dedicated Development Teams',

        icon: 'https://cdn-icons-png.flaticon.com/128/6234/6234914.png',
    },
    {
        title5: 'Product Consulting',

        icon: 'https://cdn-icons-png.flaticon.com/128/1311/1311144.png',
    },
    {
        title9: 'Product Engineering',

        icon: 'https://cdn-icons-png.flaticon.com/128/9924/9924209.png',
    },
    {
        title9: 'E-Governance',

        icon: 'https://cdn-icons-png.flaticon.com/128/1582/1582292.png',
    },
];

// ----------------------------------------------------------------------

export default function OfferTemplate() {
    return (
        <Container
            sx={{
                textAlign: 'center',
                pt: { xs: 5, md: 10 },
                pb: { xs: 10, md: 15 },
                marginBottom: "-4rem"
            }}
        >
            <Typography variant="h2">What we offer</Typography>

            <Typography
                sx={{
                    mt: 3,
                    mx: 'auto',
                    maxWidth: 480,
                    color: 'text.secondary',
                    mb: { xs: 8, md: 10 },
                    fontSize: "19px",
                    fontFamily: "sans-serif"
                }}
            >
                Unlocking possibilities: our comprehensive offerings
            </Typography>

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


                        <Typography variant='h5'>
                            <NavLink to='/HomeLanding/Web' sx={{ mt: 5, mb: 2, }}
                                style={{
                                    color: 'black',
                                    cursor: 'pointer',
                                    textDecoration: 'None',
                                    transition: 'primary 0.3s',
                                }}>
                                {value.title1}</NavLink>
                            <NavLink to='/HomeLanding/Cus' sx={{ mt: 5, mb: 2 }}
                                style={{
                                    color: 'black',
                                    cursor: 'pointer',
                                    textDecoration: 'None',
                                    transition: 'primary 0.3s',
                                }}>
                                {value.title2}</NavLink>
                            <NavLink to='/HomeLanding/App' sx={{ mt: 5, mb: 2 }}
                                style={{
                                    color: 'black',
                                    cursor: 'pointer',
                                    textDecoration: 'None',
                                    transition: 'primary 0.3s',
                                }}>   {value.title3}</NavLink>
                            <NavLink to='/HomeLanding/Design' sx={{ mt: 5, mb: 2 }}
                                style={{
                                    color: 'black',
                                    cursor: 'pointer',
                                    textDecoration: 'None',
                                    transition: 'primary 0.3s',
                                }}>   {value.title4}</NavLink>
                            <NavLink to='/HomeLanding/Dev' sx={{ mt: 5, mb: 2 }}
                                style={{
                                    color: 'black',
                                    cursor: 'pointer',
                                    textDecoration: 'None',
                                    transition: 'primary 0.3s',
                                }}>   {value.title5}</NavLink>
                            <NavLink to='/HomeLanding/UI' sx={{ mt: 5, mb: 2 }}
                                style={{
                                    color: 'black',
                                    cursor: 'pointer',
                                    textDecoration: 'None',
                                    transition: 'primary 0.3s',
                                }}>   {value.title6}</NavLink>
                            <NavLink to='/HomeLanding/Test' sx={{ mt: 5, mb: 2 }}
                                style={{
                                    color: 'black',
                                    cursor: 'pointer',
                                    textDecoration: 'None',
                                    transition: 'primary 0.3s',
                                }}>   {value.title7}</NavLink>
                            <NavLink to='/HomeLanding/Ecommerce' sx={{ mt: 5, mb: 2 }}
                                style={{
                                    color: 'black',
                                    cursor: 'pointer',
                                    textDecoration: 'None',
                                    transition: 'primary 0.3s',
                                }}>   {value.title8}</NavLink>
                            <NavLink to='/HomeLanding/product' sx={{ mt: 5, mb: 2 }}
                                style={{
                                    color: 'black',
                                    cursor: 'pointer',
                                    textDecoration: 'None',
                                    transition: 'primary 0.3s',
                                }}>   {value.title9}</NavLink>

                        </Typography>

                        {/* <Typography sx={{ color: 'text.secondary' }}> {value.description} </Typography> */}
                    </div>
                ))}
            </Box>
        </Container>
    );
}
