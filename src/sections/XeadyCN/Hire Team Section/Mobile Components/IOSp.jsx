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
        title: 'Choose iOS Developers',
        description:
            'We provide a wide pool of talented iOS developers since we recognize that every project is different. Examine the biographies and portfolios of our team members to identify the ideal fit for your project. We have the skill you need to advance your iOS app, whether you need specialists in Swift, Objective-C, SwiftUI, or UIKit.',

    },
    {
        year: 'Step 2',
        title: 'Integrate Team into Your Projects',
        description:
            'Integrating your committed iOS developers into your projects is the next step after choosing them. In order to guarantee a smooth workflow, our developers blend in with your team and work closely with the current members. Our developers adjust to your procedures to provide outcomes effectively and efficiently, regardless of whether you employ Scrum, Agile, or another methodology.',
    },
    {
        year: 'Step 3',
        title: 'Scale On-demand',
        description:
            'You might have to scale your crew as your project develops to accommodate changing needs. It is simple to scale up or down with our flexible hiring methodology.We can help you whether you need more resources for the launch of a new feature or want to organize your staff more effectively for maintenance duties.All you have to do is inform us of your needs, and we will modify our resources to make sure your project is successful.',
    },

];

const COLORS = ['primary', 'secondary', 'warning'];

// ----------------------------------------------------------------------

export default function IOSp() {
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
                    <Typography variant="h2">Hire Dedicated iOS Developers in 3 Easy Steps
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
