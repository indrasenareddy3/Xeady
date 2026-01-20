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
        title: 'Choose Android Developers',
        description:
            'Every project has specific requirements, which we are aware of. We provide a broad pool of knowledgeable Android developers as a result. Examine the biographies and portfolios of our team members to identify the ideal fit for your project. Whether you require knowledge of Flutter, Android Studio, Java, or Kotlin, we have the skills to make your project a reality.',

    },
    {
        year: 'Step 2',
        title: 'Integrate Team into Your Projects',
        description:
            'When your team of committed Android developers is assembled, it is time to include them into your projects.In order to comprehend your objectives and guarantee a smooth workflow, our engineers will assimilate into your team with ease.In order to get results quickly, our engineers adjust to your procedures, regardless of whether you use Scrum, Agile, or another methodology.',
    },
    {
        year: 'Step 3',
        title: 'Scale On-demand',
        description:
            'You may need to scale your crew as your project develops to accommodate new needs. Our flexible recruiting methodology makes it simple to scale up or down. We can help you if you need more staff to handle maintenance duties or if you need more resources for feature improvements. Please inform us of your requirements, and we will modify our resources to meet your project needs.',
    },

];

const COLORS = ['primary', 'secondary', 'warning'];

// ----------------------------------------------------------------------

export default function Aprocess() {
    const mdUp = useResponsive('up', 'md');

    return (
        <Box
            sx={{
                bgcolor: '#fff',
                py: { xs: 10, md: 15 },
            }}
        >
            <Container >
                <Stack
                    spacing={3}
                    sx={{
                        maxWidth: 980,
                        mx: 'auto',
                        textAlign: 'center',


                    }}
                >
                    <Typography variant="h2">Hire Dedicated Android Developers in 3 Easy Steps
                    </Typography>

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
