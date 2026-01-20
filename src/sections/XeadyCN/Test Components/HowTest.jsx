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
        title: 'Requirement Gathering',
        description:
            'We carefully collect requirements in order to comprehend the goals of the project, its scope, and the expectations of its users. This helps us to develop testing methodologies that work.',
    },
    {
        year: 'Step 2',
        title: 'Test Strategy',
        description:
            'Our knowledgeable staff creates an extensive test plan that specifies the methodology, tools, and approach to guarantee complete testing coverage.',
    },
    {
        year: 'Step 3',
        title: 'Test Cases Design',
        description:
            'To verify the functionality and performance of the product, we create comprehensive test cases that cover both functional and non-functional aspects, all based on the requirements.',
    },
    {
        year: 'Step 4',
        title: 'Test Execution',
        description:
            'We rigorously carry out test cases to verify software against requirements, finding errors and guaranteeing compliance with quality standards.',
    },
    {
        year: 'Step 5',
        title: 'Bugs Reporting',
        description:
            'In order to enable effective resolution and improvement, we swiftly identify detected flaws and provide comprehensive documentation.',
    },
    {
        year: 'Step 6',
        title: 'Retest & Test Closure',
        description:
            'Before concluding the testing phase and preparing the program for release, we retest problem patches to verify resolutions and ensure software stability.',
    },

];

const COLORS = ['primary', 'secondary', 'warning', 'success', 'primary', 'secondary'];

// ----------------------------------------------------------------------

export default function HowTest() {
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
                        marginTop: "-7rem"
                    }}
                >
                    <Typography variant="h2">How We Test</Typography>
                    <Typography variant='body' sx={{ fontSize: "19px", fontFamily: "sans-serif", color: 'text.secondary' }}>
                        Ensuring Quality: Our Rigorous Testing Process
                    </Typography>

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
