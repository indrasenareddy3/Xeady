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
        title: ' Gather Requirements, Analyze, & Select Technology',
        description:
            'During this preliminary stage, we work directly with you to collect requirements, assess your business objectives, and choose the best technology for your API project. This sets the stage for a fruitful development process.',
    },
    {
        year: 'Step 2',
        title: 'Roadmap Formation',
        description:
            'We provide a comprehensive plan that outlines the deliverables, dates, and milestones for any API development project after thoroughly understanding your requirements and technology stack. Throughout the development process, alignment and transparency are guaranteed by this roadmap.',
    },
    {
        year: 'Step 3',
        title: 'Develop Your API',
        description:
            'Equipped with a robust roadmap, our proficient team proceeds with the development stage. We create dependable, scalable, and secure APIs that support your business goals by utilizing state-of-the-art technologies and industry best practices. Feedback and constant communication guarantee that the development is in line with your goals.',
    },
    {
        year: 'Step 4',
        title: 'Test APIs and infrastructure',
        description:
            'During this critical stage, we thoroughly test the underlying infrastructure and the APIs to guarantee maximum scalability, performance, and dependability. To find and fix any possible problems before to deployment, we carry out thorough testing scenarios, which include functional testing, load testing, and security testing.',
    },
    {
        year: 'Step 5',
        title: 'Ensure security',
        description:
            'In the development of APIs, security is paramount. We put strong security measures in place to protect your APIs and data from breaches, illegal access, and vulnerabilities. These protections include rate limitation, authentication, authorization, and encryption. Our proactive strategy safeguards your digital assets and guarantees adherence to industry standards.',
    },
    {
        year: 'Step 6',
        title: 'Documentation',
        description:
            'The success of your API project depends on having thorough and understandable documentation. The endpoints, parameters, payloads, and usage guidelines of your APIs are all carefully documented by us. with order to aid with integration, troubleshooting, and continuous maintenance, this documentation is an invaluable tool for developers.',
    },

];

const COLORS = ['primary', 'secondary', 'warning', 'success', 'primary', 'secondary'];

// ----------------------------------------------------------------------

export default function TruProcess() {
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
                    <Typography variant="h2">Our TrueRead Development Process</Typography>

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
