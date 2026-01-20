import PropTypes from 'prop-types';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';

import { paths } from 'src/routes/paths';

import SvgColor from 'src/components/svg-color';

// ----------------------------------------------------------------------

const COLORS = ['success', 'primary', 'warning'];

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
        name: 'Easily Manage Your Content & Scale',
        icon: 'https://cdn-icons-png.flaticon.com/128/2349/2349123.png',
        content: 'Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor. Aenean massa. Cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Donec quam felis, ultricies nec, pellentesque eu, pretium quis, sem. ',
        path: paths.marketing.services,
    },
    {
        name: 'Marketing Power',
        icon: 'https://cdn-icons-png.flaticon.com/128/2907/2907972.png',
        content: 'Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor. Aenean massa. Cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Donec quam felis, ultricies nec, pellentesque eu, pretium quis, sem. ',
        path: paths.marketing.services,
    },



];

// ----------------------------------------------------------------------

export default function CardWhy2() {
    return (
        <Container
            sx={{
                py: { xs: 5, md: 10 },

            }}
        >
            {/* <Stack
                spacing={3}
                sx={{
                    maxWidth: 480,
                    mb: { xs: 8, md: 5 },
                    mx: { xs: 'auto', md: 'unset' },


                }}
            >
                <Typography variant="overline" sx={{ color: 'text.disabled' }}>
                    Our Services
                </Typography>

                <Typography variant="h2" >We Provide</Typography>

                <Typography sx={{ color: 'text.secondary' }}>
                    Nunc nonummy metus. Donec elit libero, sodales nec, volutpat a, suscipit non, turpis.
                </Typography>
            </Stack> */}

            <Box
                sx={{
                    gap: 4,
                    display: 'grid',
                    justifyItems: "center",
                    gridTemplateColumns: {
                        xs: 'repeat(1, 1fr)',
                        sm: 'repeat(2, 1fr)',
                        md: 'repeat(3, 1fr)',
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
                    color: "primary.main"
                }}
            />

            <Stack spacing={1} sx={{ my: 5 }}>
                <Typography variant="h4">{name}</Typography>
                <Typography variant="body2" sx={{ color: 'text.secondary', fontSize: "19px", fontFamily: "sans-serif" }}>
                    {content}
                </Typography>
            </Stack>
            {/* 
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
            </IconButton> */}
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
