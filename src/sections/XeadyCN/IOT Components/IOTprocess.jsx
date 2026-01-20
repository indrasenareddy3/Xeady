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
        title: ' Discovery Stage',
        description:
            'Gaining an understanding of the objectives, needs, and requirements of the client through in-depth investigation and analysis.',
    },
    {
        year: 'Step 2',
        title: 'Feasibility Study',
        description:
            'Determining possible obstacles, evaluating technological viability, and suggesting workable solutions to ensure project success.',
    },
    {
        year: 'Step 3',
        title: 'Strategy Building',
        description:
            'Creating a customized plan that includes project goals, schedules, materials, and completion dates to ensure effective project management.',
    },
    {
        year: 'Step 4',
        title: 'Prototyping',
        description:
            'Before beginning a project completion development, design concepts are visualized, input is gathered, and ideas are refined through the creation of prototypes and mockups.',
    },
    {
        year: 'Step 5',
        title: 'Development',
        description:
            'Following deadlines and quality standards when carrying out the project concept, design, coding, and functionality.',
    },
    {
        year: 'Step 6',
        title: 'Enhancement',
        description:
            'To guarantee long-term success, the solution must be updated and improved upon constantly in response to user input, new technological developments, and shifting business requirements.',
    },
];

const COLORS = ['primary', 'secondary', 'warning', 'success', 'primary', 'secondary'];

// ----------------------------------------------------------------------

export default function IOTprocess() {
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
                    <Typography variant="h2">How We Work</Typography>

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
