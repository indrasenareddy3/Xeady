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
        title: ' Conduct App Discovery Workshop',
        description:
            'During this first stage, we work closely with you to comprehend your objectives, goals, and vision. We gather insights, identify goals, and lay the foundation for a successful app development journey through intensive brainstorming sessions and seminars.',
    },
    {
        year: 'Step 2',
        title: 'App Development Consultation',
        description:
            'For your app, we offer professional guidance that outlines the technical specifications, platform considerations, and development methodology. In order to ensure compatibility with your business goals and industry best practices, our team provides insights on technology selection, architecture design, and implementation techniques.',
    },
    {
        year: 'Step 3',
        title: 'Wireframing & Designing',
        description:
            'After that, we use wireframing and design to turn concepts into visual representations. Our designers develop wireframes and prototypes that accurately represent the functionality and user experience of your app to create user-friendly user interfaces. We improve and hone the visual components through iterative design evaluations so they complement your brand identity and user preferences.',
    },
    {
        year: 'Step 4',
        title: 'Development',
        description:
            'Our development team gives your app life after a strong foundation is in place. In accordance with the established requirements and design specifications, we code, integrate features, and develop functionality using agile approaches and best-in-class technologies.',
    },
    {
        year: 'Step 5',
        title: 'Testing',
        description:
            'An essential part of our approach is quality assurance. We put your software through extensive testing on a variety of platforms and devices to make sure its usability, performance, and overall quality match the highest requirements. Performance, security, usability, and functional testing are all part of our testing procedure.',
    },
    {
        year: 'Step 6',
        title: 'Deployment',
        description:
            'After testing is over and your software is prepared for release, we effectively manage the deployment procedure. Whether your software is being released into app stores or is being deployed to enterprise environments, we guarantee a seamless transition from development to production, offering assistance and direction at every stage.',
    },

];

const COLORS = ['primary', 'secondary', 'warning', 'success', 'primary', 'secondary'];

// ----------------------------------------------------------------------

export default function AppProcess() {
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

                    }}
                >
                    <Typography variant="h2">Our Mobile App Development Process</Typography>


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

                                <Typography variant="h4" sx={{ mt: 0.5, mb: 1 }}>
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
