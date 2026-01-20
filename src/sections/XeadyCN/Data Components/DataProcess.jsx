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
        title: ' Defining the Need',
        description:
            'In order to start, we first ascertain your goals and the main questions you hope to resolve through data analysis.',
    },
    {
        year: 'Step 2',
        title: 'Data Collection',
        description:
            'Subsequently, we collect pertinent information from multiple sources, guaranteeing precision and comprehensiveness for a sturdy examination.',
    },
    {
        year: 'Step 3',
        title: 'Data Cleaning',
        description:
            'To guarantee data quality, we painstakingly clean and preprocess the data, correcting outliers, missing numbers, and anomalies.',
    },
    {
        year: 'Step 4',
        title: 'Data Analysis',
        description:
            'Our group analyzes the data and derives valuable insights using machine learning algorithms and sophisticated statistical techniques.',
    },
    {
        year: 'Step 5',
        title: 'Data Visualizations',
        description:
            'To communicate the results in an intelligible and straightforward way, we design intelligent visualizations like graphs, charts, and dashboards.',
    },
    {
        year: 'Step 6',
        title: 'Interpreting Results',
        description:
            'In order to facilitate well-informed decision-making, we finally interpret the analysis findings, offering recommendations and practical conclusions.',
    },
];

const COLORS = ['primary', 'secondary', 'warning', 'success', 'primary', 'secondary'];

// ----------------------------------------------------------------------

export default function DataProcess() {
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
                    <Typography variant="h2">Here&apos; s How Our Data Analysis Process Works</Typography>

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
