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
        title: ' Discovery & Assessment',
        description:
            'We start by thoroughly analyzing your historical applications, pinpointing issues, and assessing your options for modernization. Our investigation stage establishes the foundation for a personalized modernization plan based on your business goals.',
    },
    {
        year: 'Step 2',
        title: 'Rehosting',
        description:
            'Our rehosting process involves moving your outdated apps to newer servers without changing their source code. By minimizing disturbance to your operations and utilizing the advantages of contemporary cloud platforms, this strategy guarantees a swift and economical transfer.',
    },
    {
        year: 'Step 3',
        title: 'Replatforming',
        description:
            'Replatforming is the approach we use for apps that need more extensive modernization. This entails maintaining data integrity and functioning while changing underlying components and dependencies to operate more effectively on contemporary infrastructure.',
    },
    {
        year: 'Step 4',
        title: 'Refactoring',
        description:
            'When significant code optimization is required, we use a refactoring strategy. In accordance with contemporary development best practices, our team of professionals reorganizes and re-architects your old software to increase maintainability, scalability, and performance.',
    },
    {
        year: 'Step 4',
        title: 'Round-the-clock Managed services',
        description:
            'Beyond modernization, we remain dedicated to your success. With our 24/7 managed services, we take care of your updated app performance and security by providing continuous maintenance, monitoring, and optimization.This frees you up to concentrate on your main business goals.',
    },

];

const COLORS = ['primary', 'secondary', 'warning', 'primary', 'secondary'];

// ----------------------------------------------------------------------

export default function Process() {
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
                    <Typography variant="h2">Our Legacy Application Modernization Approach</Typography>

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
