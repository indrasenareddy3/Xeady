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
        title: ' Requirement Gathering & Project Analysis',
        description:
            'We begin by getting an understanding of your goals for the company. We provide the foundation for a fruitful development journey by carefully gathering requirements and conducting in-depth project analysis, guaranteeing alignment with your needs and goals.',
    },
    {
        year: 'Step 2',
        title: 'Development',
        description:
            'Our skilled development team expertly and precisely realizes your concept. We create and implement your software iteratively using agile approaches, involving you at every step of the way. We offer thorough maintenance after deployment to keep your program operating efficiently.',
    },
    {
        year: 'Step 3',
        title: 'Deployment & Maintenance',
        description:
            'Using accuracy and skill, our skilled development team realizes your vision. We develop and deploy your software iteratively using agile approaches, involving you at every step of the process. In order to keep your program operating well after deployment, we offer thorough maintenance.',
    },
    {
        year: 'Step 4',
        title: 'App Performance Testing',
        description:
            'The highest priority in our development process is quality. To make sure your application satisfies the highest criteria of efficiency, scalability, and stability, we carry out thorough performance testing. We find and fix any performance bottlenecks through load and stress testing to guarantee the best possible user experience.',
    },
    

];

const COLORS = ['primary', 'secondary', 'warning', 'primary'];

// ----------------------------------------------------------------------

export default function CusProcess() {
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
                        marginTop: "-1rem"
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
