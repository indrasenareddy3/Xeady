import PropTypes from 'prop-types';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';

import SvgColor from 'src/components/svg-color';
import TextMaxLine from 'src/components/text-max-line';

// ----------------------------------------------------------------------

const COLORS = [ 'secondary', 'success','primary',];

const SERVICES = [
    {
        name: 'Quick Ramp-ups',
        icon: 'https://cdn-icons-png.flaticon.com/128/1584/1584892.png',
        content: 'Effective onboarding procedures make it possible for resources to be integrated quickly, which speeds up the start of projects. We ensure that you meet your project goals more quickly by saving you significant time through optimized methods.',

    },
    {
        name: 'Efficient Product Delivery',
        icon: 'https://cdn-icons-png.flaticon.com/128/1585/1585176.png',
        content: 'Timely delivery of superior solutions is ensured by efficient workflows and communication channels. Our committed teams collaborate well to effectively accomplish project goals and milestones while guaranteeing customer satisfaction.',

    },
    {
        name: 'Transparent Pricing',
        icon: 'https://cdn-icons-png.flaticon.com/128/12594/12594588.png',
        content: 'Optimizing budget management, transparent and competitive pricing structures will guarantee the  cost-efficiency and transparency. To optimize resource allocation and maximize return on investment, we offer clear pricing structures.',

    },




];

// ----------------------------------------------------------------------

export default function DedAdv1() {
    return (
        <Container
            sx={{
                py: { xs: 5, md: 10 },
                marginTop: "-7rem"
            }}
        >

            <Box
                sx={{
                    gap: 4,
                    display: 'grid',
                    alignItems: 'center',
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

            }}
        >
            <SvgColor
                src={icon}
                sx={{
                    width: 64,
                    height: 64,
                    mx: 'auto',
                    color: (theme) => theme.palette[COLORS[index]].main,
                }}
            />

            <Stack spacing={1} sx={{ my: 3 }}>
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
