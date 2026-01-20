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
        title: ' Strategy',
        description:
            'Establish the project goals, target audience, and expected results to create a thorough development plan that satisfies user needs and company objectives.',
    },
    {
        year: 'Step 2',
        title: 'Technical Feasibility',
        description:
            'In order to guarantee a smooth development process, determine the project technical viability by assessing hardware requirements, platform compatibility, and integration capabilities.',
    },
    {
        year: 'Step 3',
        title: 'Concept Design',
        description:
            'To ensure that the AR/VR application is in line with the project vision and user experience objectives, create conceptual ideas and wireframes that describe the user interface, interactions, and visual aesthetics.',
    },
    {
        year: 'Step 4',
        title: '2D/3D Development',
        description:
            'Utilizing cutting-edge modeling, animation, and rendering techniques, create interactive 2D/3D assets and environments to realize the creative designs in fully immersive AR/VR experiences.',
    },
    {
        year: 'Step 5',
        title: 'Final Tests',
        description:
            'To make sure the application satisfies requirements for performance, functionality, and usability, carry out thorough testing and quality assurance.',
    },
    {
        year: 'Step 5',
        title: 'Release & Updates',
        description:
            'After thorough testing and quality control, deploy the AR/VR application on the intended platforms to produce a polished and reliable end product. Iterate and release updates often in response to user input and technology developments to improve the functionality and features of the app.',
    },
];

const COLORS = ['primary', 'secondary', 'warning', 'success', 'primary', 'secondary'];

// ----------------------------------------------------------------------

export default function ARprocess() {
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
                    <Typography variant="h2">Our AR/VR App Development Process</Typography>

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
