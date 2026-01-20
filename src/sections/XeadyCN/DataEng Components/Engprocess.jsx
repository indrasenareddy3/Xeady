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
        title: ' Requirement Analysis',
        description:
            'We start by taking the time to fully comprehend your current infrastructure, data needs, and business objectives. In order to determine key performance indicators (KPIs), data sources, and intended results, our team works closely with your stakeholders. The basis for the entire data engineering effort is this analysis.',
    },
    {
        year: 'Step 2',
        title: ' Identifying Data Sources        ',
        description:
            'We then carry out an exhaustive inventory of all of your data sources, including external data streams, databases, apps, and APIs. To guarantee thorough coverage and alignment with your analytics objectives, we evaluate the amount, diversity, and speed of incoming data.',
    },
    {
        year: 'Step 3',
        title: 'Creating a Data Lake',
        description:
            'We develop and build a safe and scalable Data Lake architecture using state-of-the-art technology and best practices. A single platform for data processing, analysis, and storage is made available by this central repository, which collects unstructured and structured data from many sources. Since our data lakes are designed to be flexible, you can easily incorporate additional data sources as your needs change.',
    },
    {
        year: 'Step 4',
        title: 'Implementing Data Pipelines',
        description:
            'Extraction, transformation, and loading (ETL) of data from source systems into the Data Lake is accomplished by us using reliable data pipelines. Our automation of the data flow ensures efficiency, dependability, and real-time processing as needed by using industry-standard tools and frameworks. We can easily handle increasing data quantities and complicated conversions because to the scalability of our pipeline designs.',
    },
    {
        year: 'Step 5',
        title: 'Testing Data Quality',
        description:
            'In order to get trustworthy insights and make decisions, data integrity is essential. To assess the correctness, consistency, and quality of the data across the pipeline, we use strict testing procedures. With services ranging from schema validation and anomaly detection to data profiling and cleansing, we guarantee that your data satisfies predetermined quality criteria.',
    },
    {
        year: 'Step 6',
        title: 'Deployment',
        description:
            'After doing extensive testing and validation, we put the data engineering solution into use. To reduce downtime and interference with your operations, our deployment process is carefully designed and carried out. To enable your staff to efficiently utilize the new data infrastructure, we offer thorough documentation and training.',
    },

];

const COLORS = ['primary', 'secondary', 'warning', 'success', 'primary', 'secondary'];

// ----------------------------------------------------------------------

export default function Engprocess() {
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
                    <Typography variant="h2">How Does Our Data Engineering Process Work?</Typography>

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
