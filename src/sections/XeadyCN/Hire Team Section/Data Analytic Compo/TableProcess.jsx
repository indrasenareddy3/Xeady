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
        title: 'Requirement Gathering',
        description:
            'We begin our Tableau deployment process by collecting all of your business needs and goals.We establish key performance indicators(KPIs) and pertinent data sources that are essential for your analytics goals through in-depth talks with stakeholders.In addition, this phase entails setting deadlines, assigning required resources, and defining the project scope.',

    },
    {
        year: 'Step 2',
        title: 'Mock Designs',
        description:
            'After gathering requirements, we go on to the creative process, during which we create prototypes and mock designs that meet your requirements. We provide stakeholders with early access to visual representations of the finished product by creating wireframes and design layouts. We make sure that our designs precisely match your business objectives through iterative feedback loops.',
    },
    {
        year: 'Step 3',
        title: 'Data Integration',
        description:
            'Our deployment method is based on our ability to seamlessly integrate Tableau with various data sources. We adhere to data consistency and integrity throughout our painstaking integration of databases, online services, and spreadsheets. Strictly carried out data preparation, transformation, and cleansing enable correct analysis and the creation of insights.',
    },
    {
        year: 'Step 4',
        title: 'User Interface',
        description:
            'We then concentrate on developing user interfaces, creating clear, easy-to-use dashboards and reports. For the best possible user experience, every visualization is painstakingly tailored to highlight important trends and insights while maintaining the interface responsiveness and accessibility across a range of devices.',
    },
    {
        year: 'Step 5',
        title: 'Go-live and Documentation',
        description:
            'Following extensive testing and improvement, we implement the Tableau solution in the live environment, making sure that any problems are fixed. We also thoroughly record the implementation process in our manuals and guides, which we update on a regular basis to provide help. Users can receive training sessions to ensure efficient use of Tableau.',
    },

];

const COLORS = ['primary', 'secondary', 'warning', 'primary', 'secondary'];

// ----------------------------------------------------------------------

export default function TableProcess() {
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
                    <Typography variant="h2">Our Tableau Implementation Process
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
