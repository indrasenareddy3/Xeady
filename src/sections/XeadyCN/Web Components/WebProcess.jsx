import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Timeline from '@mui/lab/Timeline';
import TimelineDot from '@mui/lab/TimelineDot';
import Container from '@mui/material/Container';
import TimelineItem from '@mui/lab/TimelineItem';
import Typography from '@mui/material/Typography';
import TimelineContent from '@mui/lab/TimelineContent';
import TimelineConnector from '@mui/lab/TimelineConnector';
import TimelineSeparator from '@mui/lab/TimelineSeparator';

import { useResponsive } from 'src/hooks/use-responsive';

// ----------------------------------------------------------------------

const TIMELINES = [
    {
        year: 'Step 1',
        title: ' Discovery and Business Analysis',
        description:
            'We thoroughly investigate your target market, project needs, and business objectives during this first step. We uncover important opportunities and difficulties through thorough research and analysis, providing the groundwork for an effective project strategy.',
    },
    {
        year: 'Step 2',
        title: 'Front- end design and development',
        description:
            'Our team of designers and developers creates aesthetically beautiful and intuitive interfaces after thoroughly understanding your objectives and target audience. In order to guarantee a superb user experience on all platforms and devices, we place a high priority on responsive design and simple navigation.',
    },
    {
        year: 'Step 3',
        title: 'Back-end development',
        description:
            'A strong backend is the foundation of any excellent frontend. Our skilled developers create scalable, secure, and highly functional backend systems by utilizing state-of-the-art technology. We guarantee the smooth and effective operation of your website, starting with database architecture and ending with server-side logic.',
    },
    {
        year: 'Step 4',
        title: 'Integration',
        description:
            'Workflows can be made more efficient and functionally improved with integration. We optimize performance and user experience by smoothly integrating all components, including content management systems, payment gateways, and third-party APIs.',
    },
    {
        year: 'Step 5',
        title: 'Testing and Hot Fixes',
        description:
            'Quality assurance is ingrained in our development process. Rigorous testing at every stage ensures bug-free, reliable, and efficient functionality. We conduct thorough testing across multiple devices and browsers, addressing any issues promptly through hot fixes to maintain project momentum.',
    },
    {
        year: 'Step 6',
        title: 'Support and Evolution',
        description:
            'Our commitment doesn not end at launch.We provide ongoing support and maintenance to ensure your website remains secure, up- to - date, and optimized for performance.Additionally, we collaborate closely with you to incorporate feedback and implement future enhancements, ensuring your website evolves alongside your business.',
    },
];

const COLORS = ['primary', 'secondary', 'warning', 'success', 'primary', 'secondary'];

// ----------------------------------------------------------------------

export default function WebProcess() {
    const mdUp = useResponsive('up', 'md');

    return (
        <Box
            sx={{
                bgcolor: '#fff',
                py: { xs: 10, md: 15 },
            }}
        >
            <Container>
                <Stack
                    spacing={3}
                    sx={{
                        maxWidth: 980,
                        mx: 'auto',
                        textAlign: 'center',
                        mb: { xs: 8, md: 10 },
                        marginTop: "-6rem"
                    }}
                >
                    <Typography variant="h2">Our Web Development Process</Typography>

                    {/* <Typography sx={{ color: 'text.secondary', fontSize: "19px" }}>
                        Nunc nonummy metus. Donec elit libero, sodales nec, volutpat a, suscipit non, turpis.
                    </Typography> */}
                </Stack>

                <Timeline position={mdUp ? 'alternate' : 'right'}>
                    {TIMELINES.map((value, index) => (
                        <TimelineItem
                            key={value.title}
                            sx={{
                                '&:before': {
                                    ...(!mdUp && { display: 'none' }),
                                },
                            }}
                        >
                            <TimelineSeparator>
                                <TimelineDot color={COLORS[index]} />
                                <TimelineConnector />
                            </TimelineSeparator>

                            <TimelineContent sx={{ pb: { xs: 3, md: 5 } }}>
                                <Typography variant="overline" sx={{ color: `${COLORS[index]}.main`, fontSize: "17px" }}>
                                    {value.year}
                                </Typography>

                                <Typography variant="h3" sx={{ mt: 0.5, mb: 1 }}>
                                    {value.title}
                                </Typography>

                                <Typography style={{ fontSize: "18px", fontFamily: "sans-serif" }}
                                    variant="body2"
                                    sx={{
                                        color: 'text.secondary',
                                        maxWidth: { md: 460 },
                                        ...(index % 2 && {
                                            ml: 'auto',


                                        }),
                                    }}
                                >
                                    {value.description}
                                </Typography>
                            </TimelineContent>
                        </TimelineItem>
                    ))}
                </Timeline>
            </Container>
        </Box>
    );
}
