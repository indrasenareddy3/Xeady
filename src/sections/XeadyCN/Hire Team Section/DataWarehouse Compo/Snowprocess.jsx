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
        title: 'Data Strategy Identification',
        description:
            'We start by figuring out your data requirements and business goals. We establish a well-defined data strategy, establish key performance indicators (KPIs), and verify that our methodology is in line with your goals to facilitate efficient decision-making.',

    },
    {
        year: 'Step 2',
        title: 'Data Source Identification',
        description:
            'We locate and evaluate all pertinent data sources, including external feeds and internal databases. We rank these sources according to their significance to your company and make sure they work with Snowflake.',
    },
    {
        year: 'Step 3',
        title: 'End-to-end Foundation Build',
        description:
            'We create a high-performance, scalable basis for your Snowflake data warehouse. This entails configuring computer power, data storage, robust security, and adherence to industry standards.',
    },
    {
        year: 'Step 4',
        title: 'Data Source and API Integrations',
        description:
            'We provide automated and real-time data changes by connecting Snowflake to your data sources and APIs. The seamless movement of data inside the warehouse is facilitated by our customized data pipelines, which guarantee correctness and reliability.',
    },
    {
        year: 'Step 5',
        title: 'Analytics and Reporting Expansion',
        description:
            'We improve your analytics by integrating Snowflake with cutting-edge reporting and visualization technologies. We design personalized dashboards and reports and offer training to support your team in making informed decisions using data.',
    },

];

const COLORS = ['primary', 'secondary', 'warning', 'primary', 'secondary',];

// ----------------------------------------------------------------------

export default function Snowprocess() {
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
                    <Typography variant="h2">Our Snowflake Data Warehouse
                        Creation Process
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
