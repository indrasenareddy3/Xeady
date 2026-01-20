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
        title: 'Choose WooCommerce Developers',
        description:
            'Explore our carefully selected network of seasoned React.js developers, each of whom has been thoroughly examined for their knowledge of and skill with WooCommerce development. Examine in-depth profiles that highlight their abilities, background, and completed work to enable you to choose the best fit for your particular needs and goals.',

    },
    {
        year: 'Step 2',
        title: 'Integrate Team into Your Projects',
        description:
            'After selecting your team of committed React.js engineers, incorporate them into your current projects with ease. Because of their skill at adjusting to various project contexts and procedures, our developers can guarantee a seamless transfer and productive teamwork. We enable smooth integration of project management platforms and communication tools to optimize development processes and boost productivity.',
    },
    {
        year: 'Step 3',
        title: 'Scale On-demand',
        description:
            'Scale your workforce up or down with ease to meet changing needs as your project develops or expectations change. Our flexible employment strategy makes it simple to adjust to shifting project dynamics, whether you need to step up development efforts to meet deadlines or reduce back during slower times. HireWooCommerce Developers gives you the freedom to grow your team as needed, which guarantees efficient resource use and project success.',
    },

];

const COLORS = ['primary', 'secondary', 'warning'];

// ----------------------------------------------------------------------

export default function Wooprocess() {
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
                    <Typography variant="h2">Hire Dedicated WooCommerce Developers
                        in 3 Easy Steps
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
