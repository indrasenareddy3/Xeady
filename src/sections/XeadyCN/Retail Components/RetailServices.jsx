import PropTypes from 'prop-types';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';

import SvgColor from 'src/components/svg-color';
import TextMaxLine from 'src/components/text-max-line';

// ----------------------------------------------------------------------


const SERVICES = [
    {
        name: 'eCommerce Website Development',
        icon: '/assets/icons/service/ic_service_seo.svg',
        content: 'Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor. Aenean massa. Cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus.',

    },
    {
        name: 'Multi-Vendor Marketplace Development',
        icon: '/assets/icons/service/ic_service_mail.svg',
        content: 'Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor. Aenean massa. Cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus.',

    },
    {
        name: 'Shopify eCommerce Development',
        icon: '/assets/icons/service/ic_service_analysis.svg',
        content: 'Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor. Aenean massa. Cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus.',

    },
    {
        name: 'Magento eCommerce Development',
        icon: '/assets/icons/service/ic_service_analysis.svg',
        content: 'Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor. Aenean massa. Cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus.',

    },
    {
        name: 'WooCommerce Store Development',
        icon: '/assets/icons/service/ic_service_analysis.svg',
        content: 'Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor. Aenean massa. Cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus.',

    },
    {
        name: 'B2B eCommerce Development',
        icon: '/assets/icons/service/ic_service_analysis.svg',
        content: 'Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor. Aenean massa. Cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus.',

    },
    {
        name: 'Multichannel eCommerce Development',
        icon: '/assets/icons/service/ic_service_analysis.svg',
        content: 'Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor. Aenean massa. Cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus.',

    },
    {
        name: 'eCommerce Marketplace Development',
        icon: '/assets/icons/service/ic_service_analysis.svg',
        content: 'Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor. Aenean massa. Cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus.',

    },
    {
        name: 'Custom Integrations',
        icon: '/assets/icons/service/ic_service_analysis.svg',
        content: 'Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor. Aenean massa. Cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus.',

    },
    {
        name: 'eCommerce Migration and Maintenance',
        icon: '/assets/icons/service/ic_service_analysis.svg',
        content: 'Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor. Aenean massa. Cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus.',

    },




];

// ----------------------------------------------------------------------

export default function RetailServices() {
    return (
        <Container
            sx={{
                py: { xs: 5, md: 10 },
            }}
        >
            <Stack sx={{ textAlign: "center", marginBottom: "5rem" }} spacing={2}>
                <Typography variant='h2'>
                    eCommerce Software Development Services
                </Typography>
                <Typography variant='body' sx={{ color: "text.secondary", fontSize: "19px" }}>
                    Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor. Aenean massa.
                    Cum sociis natoque penatibus et magnis dis
                    parturient montes, nascetur ridiculus mus. Donec quam felis, ultricies nec, pellentesque eu, pretium quis, sem.
                </Typography>
            </Stack>

            <Box
                sx={{
                    gap: 4,
                    display: 'grid',
                    alignItems: 'center',
                    gridTemplateColumns: {
                        xs: 'repeat(1, 1fr)',
                        sm: 'repeat(2, 1fr)',
                        md: 'repeat(2, 1fr)',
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

            }}
        >
            <SvgColor
                src={icon}
                sx={{
                    width: 88,
                    height: 88,
                    mx: 'auto',
                    color: "orangered"
                }}
            />

            <Stack spacing={1} sx={{ my: 5 }}>
                <TextMaxLine variant="h4">{name}</TextMaxLine>
                <Typography variant="body2" sx={{ color: 'text.secondary', fontSize: "19px", fontFamily: "sans-serif" }}>
                    {content}
                </Typography>
            </Stack>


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
