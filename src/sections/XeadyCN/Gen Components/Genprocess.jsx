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
        title: 'Data Collection and Preparation',
        description:
            'In order to train our AI models, we painstakingly gather and prepare the data. The procedure entails locating pertinent data sources, obtaining the data, purging it of errors, and preparing it so that it is appropriate for training the model. In order to create a strong basis for precise model development, data quality and integrity must be maintained.',
    },
    {
        year: 'Step 2',
        title: 'GenAI Model Development',
        description:
            'Our knowledgeable staff creates unique AI model architectures that are suited to your particular needs. We take great care in choosing the methods and algorithms that are most appropriate for generative AI applications, making sure the models are tuned to produce the intended results with outstanding efficiency.',
    },
    {
        year: 'Step 3',
        title: 'Model Training and Fine-tuning',
        description:
            'We give the prepared data to the AI models so they can learn patterns and perform at their best. In order to improve accuracy, efficiency, and overall effectiveness, we refine the models iteratively by changing configurations and parameters. The models are made sure to satisfy the necessary criteria through rigorous testing and validation.',
    },
    {
        year: 'Step 4',
        title: 'Parameter Tuning',
        description:
            'To further improve the model performance, we concentrate on adjusting its hyperparameters.To get the best results and fully utilize the capabilities of the model, we adjust the parameters in response to validation findings using strategies like grid search and random search.',
    },
    {
        year: 'Step 5',
        title: 'Model Deployment',
        description:
            'Next, we integrate the trained AI models into the appropriate systems or platforms and make sure they work and are compatible with them seamlessly. Finally, we deploy the models into real-world settings. The performance of the models in actual situations is thoroughly tested to ensure that they fulfill the necessary requirements for industrial use.',
    },
    {
        year: 'Step 6',
        title: 'Model Monitoring',
        description:
            'We deploy resilient monitoring systems and tools to track the real-time performance of the models, keeping an eye on important parameters like latency, accuracy, and resource usage. We can quickly see any deviations or problems thanks to this continuous monitoring, which makes it possible to make the necessary upgrades and tweaks to keep the model operating at its best and remaining reliable.',
    },

];

const COLORS = ['primary', 'secondary', 'warning', 'success', 'primary', 'secondary'];

// ----------------------------------------------------------------------

export default function Genprocess() {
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
                    <Typography variant="h2">Our GenerativeAI Development Process</Typography>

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
