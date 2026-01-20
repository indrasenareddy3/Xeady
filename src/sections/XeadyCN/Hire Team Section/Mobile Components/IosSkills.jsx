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
        name: 'Swift',
        icon: 'https://cdn-icons-png.flaticon.com/128/160/160190.png',
        content: 'Swift is an incredibly strong and user-friendly programming language, and our iOS developers are highly skilled in it. The foundation of your iOS apps is composed of stylish, modern, and efficient code, which they create with Swift. ',

    },
    {
        name: 'Xcode',
        icon: 'https://cdn-icons-png.flaticon.com/128/3573/3573187.png',
        content: 'Our developers use Xcode, the integrated development environment for creating iOS apps, to their full advantage. With their extensive knowledge of this tool, they can quickly write, test, and debug apps. ',

    },
    {
        name: 'Objective C',
        icon: 'https://cdn-icons-png.flaticon.com/128/16146/16146113.png',
        content: 'With a solid foundation in Objective-C, Swift precursor, our developers make sure that iOS apps integrate and move smoothly by maintaining compatibility with existing codebases and utilizing its capabilities as needed.',

    },
    {
        name: 'TestFlight',
        icon: 'https://img.icons8.com/?size=50&id=D7L9AFq8YpdH&format=png',
        content: 'TestFlight is an excellent tool that our developers use to collect user input, update programs, and submit flawless, high-quality apps to the App Store. TestFlight is an iOS platform that Apple developed. ',

    },




];

// ----------------------------------------------------------------------

export default function IosSkills() {
    return (
        <Container
            sx={{
                py: { xs: 5, md: 10 },
                marginBottom: "3rem"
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
                    color: (theme) => theme.palette[COLORS[index]].main,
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
