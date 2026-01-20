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
        name: 'Customers on Every Platform',
        icon: 'https://cdn-icons-png.flaticon.com/128/4249/4249058.png',
        content: 'Your eCommerce website will function at its best across PCs, tablets, and mobile devices thanks to its full responsive design. By addressing a larger audience, this widespread accessibility will not only improve exposure across all technology platforms but also spur higher profitability.',
        path: paths.marketing.services,
    },
    {
        name: 'Fast & Easy Buying',
        icon: 'https://cdn-icons-png.flaticon.com/128/3344/3344835.png',
        content: 'To create websites that load extremely quickly, our developers combine tried-and-true processes with cutting-edge methods. This guarantees that clients can easily go from perusing to purchasing, improving their buying experience and boosting your sales faster. ',
        path: paths.marketing.services,
    },
    {
        name: 'Strong Product Features & Capabilities',
        icon: 'https://cdn-icons-png.flaticon.com/128/839/839860.png',
        content: 'We have the answers you require, regardless of whether you sell conventional goods or distinctive, personalized possibilities. Our staff is capable of handling any unique features or customized product functionality you may need. We can meet any and all of your demands. ',
        path: paths.marketing.services,
    },



];

// ----------------------------------------------------------------------

export default function HereWhy() {
    return (
        <Container
            sx={{
                py: { xs: 5, md: 10 },

            }}
        >
            <Stack sx={{ textAlign: "center" }} spacing={2}>
                <Typography variant='h2'>
                    Here&apos;s Why
                </Typography>
                <Typography variant='body' sx={{ fontSize: "19px", fontFamily: "sans-serif" }}>
                    You will be thrilled with the outcomes we get for you.
                </Typography>
            </Stack>
            <br /><br />

            <Box
                sx={{
                    gap: 4,
                    display: 'grid',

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
    const { name, icon, content } = service;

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
                    width: 68,
                    height: 68,
                    mx: 'auto',
                    color: "primary.main"
                }}
            />

            <Stack spacing={1} sx={{ my: 5 }}>
                <Typography variant="h5">{name}</Typography>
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
