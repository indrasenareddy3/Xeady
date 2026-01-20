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
        title: 'Platform Discovery',
        description:
            'Our first step is to comprehend your needs and determine which blockchain platform is best for your decentralized application (dApp).',
    },
    {
        year: 'Step 2',
        title: 'Architecture Design',
        description:
            'Our team creates the dApp architecture, outlining all of its parts, functions, and data movement to guarantee efficiency, security, and scalability.',
    },
    {
        year: 'Step 3',
        title: 'Development',
        description:
            'Competent developers create front-end interfaces, integrate backend features, and code smart contracts to make your dApp a reality.',
    },
    {
        year: 'Step 4',
        title: 'Testing',
        description:
            'We put your dApp through extensive testing to find and fix any problems or vulnerabilities and guarantee its dependability and functionality.',
    },
    {
        year: 'Step 5',
        title: 'Deployment',
        description:
            'Upon testing, we launch your decentralized application (dApp) on the selected blockchain network, enabling user access and practical implementation.',
    },
    {
        year: 'Step 6',
        title: 'Tech Support',
        description:
            'We give you continuous technical support to take care of any problems, apply updates, and make sure your dApp runs smoothly so you can concentrate on your business objectives.',
    },

];

const COLORS = ['primary', 'secondary', 'warning', 'success', 'primary', 'secondary'];

// ----------------------------------------------------------------------

export default function DApp() {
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
                    <Typography variant="h2">Our dApp Development Process?</Typography>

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
                                <Typography variant="body" sx={{ mt: 0.5, mb: 1, color: "text.secondary", fontFamily: "sans-serif", fontSize: "19px" }}>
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
