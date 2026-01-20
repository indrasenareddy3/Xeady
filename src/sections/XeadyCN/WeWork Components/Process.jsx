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
        title: 'Start a Conversation',
        description:
            'With expert’s assistance for high-quality website creation and development, unleash the potential of digital media. Our visually striking, appealing, and user-centric designs with faultless functionality of the systems help you realize your online vision and achieve your goals.',
    },
    {
        year: 'Step 2',
        title: 'Choose Engagement Model',
        description:
            'We will help you select the ideal engagement model after we have a complete understanding of your project goals. We will tailor our approach to meet your specific needs, whether you prefer a time and material agreement, fixed-price contract, or a dedicated staff.',
    },
    {
        year: 'Step 3',
        title: 'Review Pricing Options',
        description:
            ' We ensure that you are aware of all costs by providing options for transparent pricing. With our extensive pricing options, which are determined by the project requirements and the engagement type you have chosen, you can make well-informed selections.',
    },
    {
        year: 'Step 4',
        title: 'Get Started',
        description:
            'Now that the engagement model and price choices have been determined, it is time to go on with your project. Our team will work very hard to deliver excellent solutions that meet your needs and exceed your company objectives. Let us embark on this trip together and make your vision a reality.',
    },
    {
        year: 'Step 5',
        title: 'Get Results',
        description:
            ' We are still committed to delivering tangible results that advance your objectives as the project progresses. Using our knowledge, experience, and dedication to success, we will work nonstop to meet and exceed your expectations. Together, we will celebrate the victories and pivotal moments that support the expansion of your business.',
    },
];

const COLORS = ['primary', 'secondary', 'warning', 'success', 'primary'];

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
                    }}
                >
                    <Typography variant="h2">The Seamless Process We Follow</Typography>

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

                                <Typography style={{ fontSize: "17px" }}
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
