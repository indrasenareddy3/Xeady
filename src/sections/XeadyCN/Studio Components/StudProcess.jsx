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
        title: ' UX Research',
        description:
            'We dedicate ourselves to fully comprehending the needs, behaviors, and pain points of your consumers during this critical stage. We obtain important information that guides each design choice through market research, analytics, polls, and interviews.',
    },
    {
        year: 'Step 2',
        title: 'UX Strategy',
        description:
            'Using the knowledge gathered from our research, we create a thorough UX strategy that is specific to your objectives and target audience. To direct the design process and guarantee compatibility with your company objectives, we create user personas, plan user journeys, and set key performance indicators (KPIs).',
    },
    {
        year: 'Step 3',
        title: 'Wireframing & Prototyping',
        description:
            'After establishing a sound plan, we start using wireframing and prototyping to turn concepts into workable solutions. The skeletal framework for a digital product is provided by wireframes, which also describe its functionality. After that, prototypes give these wireframes life and enable stakeholders to engage with and comment on the suggested designs.',
    },
    {
        year: 'Step 4',
        title: 'Design Handoffs',
        description:
            'Following refinement and approval of the prototype, we move on to the design handoff stage. To facilitate an easy transfer from design to development, we provide developers with thorough design assets and documentation in this case. Maintaining adherence to the design vision during this phase requires clear communication and teamwork.',
    },
    {
        year: 'Step 5',
        title: 'Usability Tests',
        description:
            'Our process is centered around the needs of the user, and usability testing is where it really comes to life. In order to get input on the product usability, accessibility, and general user experience, we run thorough testing sessions with actual users.This priceless feedback guarantees that the finished product fulfills user expectations and guides incremental improvements.',
    },
    {
        year: 'Step 6',
        title: 'UX Optimization',
        description:
            'Launch is just the beginning of the journey. Because we think that improvement never stops, we employ data analytics and user input to inform every step of the UX optimization process. We work to maximize impact and engagement by optimizing the user experience through A/B testing and iterative design iterations.',
    },


];

const COLORS = ['primary', 'secondary', 'warning', 'primary', 'secondary', 'warning'];

// ----------------------------------------------------------------------

export default function StudProcess() {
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
                    <Typography variant="h2">Here&apos;s Our Design Process</Typography>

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

                                <Typography variant="h4" sx={{ mt: 0.5, mb: 1 }}>
                                    {value.title}
                                </Typography>
                                <Typography variant="body" sx={{ mt: 0.5, mb: 1, color: "text.secondary", fontFamily: "sans-serif", fontSize: "19px" }}>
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
