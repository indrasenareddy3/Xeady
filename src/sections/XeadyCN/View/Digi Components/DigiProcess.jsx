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
        title: 'Understand Your Business Goals',
        description:
            'In order to match your strategic goals and vision with our blockchain solutions, we start by carefully analyzing your business objectives and requirements.',
    },
    {
        year: 'Step 2',
        title: 'Audit Current Operations to Evaluate Risks & Opportunities',
        description:
            'Align with industry standards and regulatory compliance by conducting a comprehensive audit of your present operations to find possible hazards and opportunities for blockchain integration.',
    },
    {
        year: 'Step 3',
        title: 'Set Benchmark Against Peers',
        description:
            'Compare your company performance to that of other businesses in the same field to learn about best practices and new trends that will inform our blockchain development plan and provide us the greatest competitive edge.',
    },
    {
        year: 'Step 4',
        title: 'Create an Execution Plan',
        description:
            'Provide a thorough implementation strategy that explains the resources, timetable, goals, and milestones for blockchain development. Make sure it is clear and in line with your company goals and limitations.',
    },
    {
        year: 'Step 5',
        title: 'Map out Technology',
        description:
            'Determine and assess which blockchain platforms and technologies best fit your needs, taking into account key elements like security, interoperability, scalability, and consensus methods.',
    },
    {
        year: 'Step 6',
        title: 'Manage',
        description:
            'To control the blockchain development process and ensure timely delivery, productive collaboration, and alignment with project goals and objectives, apply agile project management approaches.',
    },
    {
        year: 'Step 7',
        title: 'Report',
        description:
            'During the blockchain development lifecycle, provide frequent updates and progress reports to stakeholders. This will promote openness, communication, and stakeholder involvement while facilitating well-informed decision-making and course corrections as needed.',
    },

];

const COLORS = ['primary', 'secondary', 'warning', 'success', 'primary', 'secondary', 'warning'];

// ----------------------------------------------------------------------

export default function DigiProcess() {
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
                    <Typography variant="h2">Our Digital Transformation Process</Typography>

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
