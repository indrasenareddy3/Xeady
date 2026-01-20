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
        title: '  CI/ CD Pipelines',
        description:
            'To automate testing and deployment, implement pipelines for continuous integration and delivery. This guarantees software releases of the highest caliber and updates at a timely pace.',

    },
    {
        year: 'Step 2',
        title: 'Automate Infrastructure',
        description:
            'Use infrastructure as code, or IaC, to automate cloud resource provisioning and administration. This method creates uniform conditions, decreases errors, and boosts efficiency.',
    },
    {
        year: 'Step 3',
        title: ' Code Infrastructure',
        description:
            'Define and manage infrastructure using code using tools like AWS CloudFormation and Terraform to guarantee scalable and repeatable deployments.',
    },
    {
        year: 'Step 4',
        title: '  Monitoring & Logging',
        description:
            'Put thorough monitoring and recording systems in place to get up-to-date information on the functionality and health of your system. This aids in the early identification and fixing of problems.',
    },
    {
        year: 'Step 5',
        title: 'Communication & Collaboration',
        description:
            'Utilize platforms such as AWS CodeStar and Slack to enable smooth communication and cooperation between the development and operations teams. As a result, processes run smoothly and problems are solved quickly.',
    },

];

const COLORS = ['primary', 'secondary', 'warning', 'primary', 'secondary'];

// ----------------------------------------------------------------------

export default function AWSprocess2() {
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
                    <Typography variant="h2">We follow a step-by-step approach to
                        delivering AWS DevOps Services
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
