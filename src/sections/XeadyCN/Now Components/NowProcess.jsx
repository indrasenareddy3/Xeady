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
        title: 'Defining the requirement',
        description:
            'In order to identify the project requirements, comprehend your business objectives, and describe the scope of the ServiceNow application, we first work closely with you.',
    },
    {
        year: 'Step 2',
        title: 'Defining the data model',
        description:
            'Our specialists define the data model, making sure it reflects your business operations correctly and adheres to ServiceNow best practices for maximum scalability and performance.',
    },
    {
        year: 'Step 3',
        title: 'Building the ServiceNow app',
        description:
            'We design the ServiceNow application with industry-leading development processes and methodologies, emphasizing the delivery of solid functionality, a user-friendly interface, and smooth connection with current systems.',
    },
    {
        year: 'Step 4',
        title: 'Testing the app',
        description:
            'Before deploying the ServiceNow application, our committed quality assurance team thoroughly tests it to make sure all of its features, performance, and security match the highest requirements.',
    },
    {
        year: 'Step 5',
        title: 'Publishing the app',
        description:
            'We proceed with publishing the application after testing is over and you are satisfied, making sure the deployment process runs smoothly and provide continuous support to guarantee the application success going forward.',
    },


];

const COLORS = ['primary', 'secondary', 'warning', 'primary', 'success'];

// ----------------------------------------------------------------------

export default function NowProcess() {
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
                    <Typography variant="h2">Our ServiceNow Development Process</Typography>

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
