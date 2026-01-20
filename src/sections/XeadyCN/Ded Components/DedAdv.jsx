import PropTypes from 'prop-types';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';

import SvgColor from 'src/components/svg-color';
import TextMaxLine from 'src/components/text-max-line';

// ----------------------------------------------------------------------

const COLORS = ['primary', 'secondary', 'success', 'warning'];

const SERVICES = [
    {
        name: 'Top Coders',
        icon: 'https://cdn-icons-png.flaticon.com/128/10746/10746737.png',
        content: 'Get access to the elite personnel with expertise within cutting-edge technology, guaranteeing the creative solutions. Our professionals can confidently and expertly move your projects forward thanks to their vast expertise and skills of the developers',

    },
    {
        name: 'Customer-centric Approach',
        icon: 'https://cdn-icons-png.flaticon.com/128/6154/6154399.png',
        content: 'Our solutions promote long-term partnerships and user pleasure since they are designed with your business goals and user needs in mind. Understanding your needs is our top priority in order to produce extraordinary results that go above and beyond.',

    },
    {
        name: 'Versatile Teams',
        icon: 'https://cdn-icons-png.flaticon.com/128/2364/2364743.png',
        content: 'Our adaptable teams, well-equipped to manage a wide range of projects, adjust to shifting demands while optimizing output. Our committed teams guarantee the best possible resource usage for project success, whether scaling up or down.',

    },




];

// ----------------------------------------------------------------------

export default function DedAdv() {
    return (
        <Container
            sx={{
                py: { xs: 5, md: 10 },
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
