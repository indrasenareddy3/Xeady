import PropTypes from 'prop-types';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';

import { RouterLink } from 'src/routes/components';

import Iconify from 'src/components/iconify';
import SvgColor from 'src/components/svg-color';
// import TextMaxLine from 'src/components/text-max-line';

// ----------------------------------------------------------------------

const COLORS = ['primary', 'secondary', 'success', 'warning'];

const SERVICES = [
    {
        name: 'Web Application Development',
        icon: 'https://cdn-icons-png.flaticon.com/128/2335/2335265.png',
        content: 'Our top-notch B2B and B2C web apps power modern organizations and we have over ten years of expertise building them.',
        path: "/HomeLanding/Web",
    },
    {
        name: 'Outsourced Product Development',
        icon: 'https://cdn-icons-png.flaticon.com/128/4767/4767100.png',
        content: 'Use our outsourced product development services to spur innovation. customized options to ensure your success. ',
        path: "/HomeLanding/Product",
    },
    {
        name: 'DevOps & Cloud Services',
        icon: 'https://cdn-icons-png.flaticon.com/128/5680/5680565.png',
        content: 'DevOps and cloud services can help you streamline operations. Let your company become more scalable and efficient.',
        path: "/HomeLanding/Dev",
    },
    {
        name: 'Custom Software Development',
        icon: 'https://cdn-icons-png.flaticon.com/128/2010/2010990.png',
        content: 'Personalized options to meet your company requirements. Gain superiority in the custom software development. ',
        path: "/HomeLanding/Cus",
    },


];

// ----------------------------------------------------------------------

export default function MainServices() {
    return (
        <Container
            sx={{
                py: { xs: 5, md: 10 },
            }}
        >
            <Stack
                spacing={3}
                sx={{ textAlign: "center" }}
            >
                {/* <Typography variant="overline" sx={{ color: 'text.disabled' }}>
                    Our Services
                </Typography> */}

                <Typography variant="h2" >Our Software Application Development Services</Typography>

                <Typography sx={{ color: 'text.secondary', fontSize: "19px", fontFamily: "sans-serif" }}>
                    Using Our Software Application Development Services, you may turn your concepts into effective software solutions. Join forces with us to infuse your
                    company with simplicity, efficiency, and creativity.
                </Typography>
            </Stack>

            <Box
                sx={{
                    gap: 2,
                    display: 'grid',
                    alignItems: 'center',
                    gridTemplateColumns: {
                        xs: 'repeat(1, 1fr)',
                        sm: 'repeat(2, 1fr)',
                        md: 'repeat(4, 1fr)',
                    },
                    marginTop: "4rem"
                }}
            >
                {SERVICES.map((service, index) => (
                    <ServiceItem key={service.name} service={service} index={index} />
                ))}
            </Box>
        </Container>
    );
}

// ----------------------------------------------------------------------

function ServiceItem({ service, index }) {
    const { name, icon, content, path } = service;

    return (
        <Card
            sx={{
                px: 4,
                py: 5,
                textAlign: 'center',

                // ...(index === 1 && {
                //     py: { xs: 5, md: 8 },
                // }),
                // ...(index === 2 && {
                //     py: { xs: 5, md: 10 },
                //     boxShadow: (theme) => ({ md: theme.customShadows.z24 }),
                // }),

            }}
        >
            <SvgColor
                src={icon}
                sx={{
                    width: 88,
                    height: 88,
                    mx: 'auto',
                    color: (theme) => theme.palette[COLORS[index]].main,
                }}
            />

            <Stack spacing={3} sx={{ my: 5 }}>
                <Typography variant="h5" sx>{name}</Typography>
                <Typography variant="body2" m sx={{ color: 'text.secondary', fontSize: "19px", fontFamily: "sans-serif" }}>
                    {content}
                </Typography>
            </Stack>

            <IconButton
                component={RouterLink}
                href={path}
                color={
                    (index === 0 && 'primary') ||
                    (index === 1 && 'secondary') ||
                    (index === 2 && 'success') ||
                    'warning'
                }
            >
                <Iconify icon="carbon:direction-straight-right" />
            </IconButton>
        </Card>
    );
}

ServiceItem.propTypes = {
    index: PropTypes.number,
    service: PropTypes.shape({
        name: PropTypes.string,
        path: PropTypes.string,
        content: PropTypes.string,
        icon: PropTypes.oneOfType([PropTypes.string, PropTypes.element]),
    }),
};
