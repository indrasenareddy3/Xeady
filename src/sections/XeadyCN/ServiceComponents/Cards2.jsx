import PropTypes from 'prop-types';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';

import { paths } from 'src/routes/paths';
import { RouterLink } from 'src/routes/components';

import Iconify from 'src/components/iconify';
import SvgColor from 'src/components/svg-color';

// ----------------------------------------------------------------------

const COLORS = ['success', 'primary', 'warning', 'secondary'];

const SERVICES = [
    // {
    //     name: 'Web Application Development',
    //     icon: '/assets/icons/service/ic_service_seo.svg',
    //     content: 'Nunc nonummy metus. Donec elit libero',
    //     path: paths.marketing.services,
    // },
    // {
    //     name: 'Outsourced Product Development',
    //     icon: '/assets/icons/service/ic_service_mail.svg',
    //     content: 'Nunc nonummy metus. Donec elit libero',
    //     path: paths.marketing.services,
    // },
    // {
    //     name: 'DevOps',
    //     icon: '/assets/icons/service/ic_service_analysis.svg',
    //     content: 'Nunc nonummy metus. Donec elit libero',
    //     path: paths.marketing.services,
    // },
    // {
    //     name: 'Custom Software Development',
    //     icon: '/assets/icons/service/ic_service_bullhorn.svg',
    //     content: 'Nunc nonummy metus. Donec elit libero',
    //     path: paths.marketing.services,
    // },
    {
        name: 'Blockchain',
        icon: 'https://cdn-icons-png.flaticon.com/128/2152/2152349.png',
        content: 'Using the  blockchain development to unlock the future. Utilize our experience to safely and openly innovate your technology. ',
        path: "/HomeLanding/Block",
    },
    {
        name: 'Mobile Application Development',
        icon: 'https://cdn-icons-png.flaticon.com/128/5738/5738077.png',
        content: 'Develop mobile applications that improve user experiences. Our knowledge, your vision, and flawless outcomes',
        path: "/HomeLanding/App",
    },
    {
        name: 'Enterprise Content Management',
        icon: 'https://cdn-icons-png.flaticon.com/128/3456/3456335.png',
        content: 'Using enterprise content management increase efficiency, processes and effortlessly arrange information. ',
        path: paths.marketing.services,
    },
    {
        name: 'Testing & QA',
        icon: 'https://cdn-icons-png.flaticon.com/128/3281/3281188.png',
        content: 'Make sure everything is up to the part with Testing & QA services, For increase in  software reliability, performance and quality  ',
        path: "/HomeLanding/Test",
    },

];

// ----------------------------------------------------------------------

export default function Cards2() {
    return (
        <Container
            sx={{
                py: { xs: 5, md: 10 },
                marginTop: "-11rem"
            }}
        >
            <Stack
                spacing={3}
                sx={{
                    maxWidth: 480,
                    mb: { xs: 8, md: 5 },
                    mx: { xs: 'auto', md: 'unset' },
                    textAlign: "center",

                }}
            >
                {/* <Typography variant="overline" sx={{ color: 'text.disabled' }}>
                    Our Services
                </Typography> */}

                {/* <Typography variant="h2" >We Provide</Typography>

                <Typography sx={{ color: 'text.secondary' }}>
                    Nunc nonummy metus. Donec elit libero, sodales nec, volutpat a, suscipit non, turpis.
                </Typography> */}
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

            <Stack spacing={1} sx={{ my: 5 }}>
                <Typography variant="h6">{name}</Typography>
                <Typography variant="body2" sx={{ color: 'text.secondary', fontSize: "19px", fontFamily: "sans-serif" }}>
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
