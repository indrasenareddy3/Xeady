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
        title: ' AI Product Discovery',
        description:
            'Through seminars and conversations, we investigate the needs, objectives, and possible applications of AI and ML for our clients at this phase. Together, we establish the project parameters and performance measures.',
    },
    {
        year: 'Step 2',
        title: 'Data Cleaning',
        description:
            'By carefully removing duplicates, outliers, and missing values from the raw data, we guarantee quality and consistency and provide the groundwork for future analysis.',
    },
    {
        year: 'Step 3',
        title: 'Data Preparation',
        description:
            'In order to ensure accuracy and robustness, we separate the data into training sets, incorporate features, and prepare the data for model training.',
    },
    {
        year: 'Step 4',
        title: 'AI/ML Model Training',
        description:
            'We use sophisticated algorithms to train models on labeled data, adjusting parameters to achieve the best possible results and practicality.',
    },
    {
        year: 'Step 5',
        title: 'AI Product Deployment',
        description:
            'After being carefully tested to ensure that they live up to expectations, models are seamlessly incorporated into production systems, guaranteeing scalability and reliability.',
    },
    {
        year: 'Step 5',
        title: 'AI Model Monitoring',
        description:
            'Long-term efficacy can be ensured by regularly tracking model performance after deployment, which enables iterative modifications based on user feedback and shifting requirements.',
    },
];

const COLORS = ['primary', 'secondary', 'warning', 'success', 'primary', 'secondary'];

// ----------------------------------------------------------------------

export default function AIprocess() {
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
                    <Typography variant="h2">Our AI and ML Development Process</Typography>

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
