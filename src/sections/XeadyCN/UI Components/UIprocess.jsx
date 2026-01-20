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
        title: ' Discover',
        description:
            'Identifying our product goals is the first stage in our process. We decide on the goals and ways in which our product should benefit people. Through comprehension of consumer requirements and expectations, we can create a product that fulfills their demands and offers a smooth experience. We employ user behavior analysis to pinpoint problem areas and locations where users become frustrated, and we utilize this data to shape our design choices.',
    },
    {
        year: 'Step 2',
        title: 'Define',
        description:
            'Defining our product goals is the next stage in our process. We decide on the goals and ways in which our product should benefit people. Through comprehension of consumer requirements and expectations, we can create a product that fulfills their demands and offers a smooth experience. We employ user behavior analysis to pinpoint problem areas and locations where users become frustrated, and we utilize this data to shape our design choices.',
    },
    {
        year: 'Step 3',
        title: 'Design',
        description:
            'We prioritize accessibility and usability in our design process. We make sure that our product has few distractions, straightforward navigation, and is intuitive and easy to use. In order to connect with users in a clear and understandable way, we also employ direct and short language. To make sure our designs satisfy user needs and offer an excellent user experience, we test and refine them.',
    },
    {
        year: 'Step 4',
        title: 'Deliver',
        description:
            'Lastly, we provide a smooth, accessible, user-friendly interface with minimum distractions and straightforward navigation. To better understand customer demands and make sure that UX enhancements in the future produce even better outcomes, we gather user input. By adhering to this procedure, we make sure that our goods offer outstanding user experiences and satisfy our customer needs.',
    },

];

const COLORS = ['primary', 'secondary', 'warning', 'success'];

// ----------------------------------------------------------------------

export default function UIprocess() {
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
                    <Typography variant="h2">User Experience Matters the Most.<br />
                        Here&apos;s How it all Works</Typography>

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
