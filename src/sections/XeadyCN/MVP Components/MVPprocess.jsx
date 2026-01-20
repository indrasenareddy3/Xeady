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
        title: ' Requirement Analysis',
        description:
            'To guarantee coordination and clarity from the beginning, we begin by carefully examining your needs, comprehending your corporate objectives, and establishing project goals. ',
    },
    {
        year: 'Step 2',
        title: 'Design',
        description:
            'In order to guarantee smooth navigation and engagement, our talented designers map out the user interface and experience while producing designs that are both aesthetically pleasing and intuitive. ',
    },
    {
        year: 'Step 3',
        title: 'Development',
        description:
            'With a well-thought-out plan in place, our developers code and integrate features in accordance with the specifications and design, bringing your project to life.',
    },
    {
        year: 'Step 4',
        title: 'QA',
        description:
            'An essential part of our procedure is quality assurance. We test your program thoroughly on a variety of aspects to make sure it works, performs well, and is secure. ',
    },
    {
        year: 'Step 5',
        title: 'Delivery and Supports',
        description:
            'We deliver the finished program after testing is finished and it satisfies our high requirements. Our support staff is here to handle any problems and offer continuous help as required.',
    },


];

const COLORS = ['primary', 'secondary', 'warning', 'primary', 'success'];

// ----------------------------------------------------------------------

export default function MVPprocess() {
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
                        marginTop: "-8rem"
                    }}
                >
                    <Typography variant="h2">Our Software Development Process</Typography>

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
