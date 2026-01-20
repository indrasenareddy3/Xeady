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
        title: ' Discovery Stage',
        description:
            'In order to fully comprehend our clients goal, needs, and difficulties, we work directly with them during the exploration phase.In order to specify project goals, identify important stakeholders, and lay out the work scope, this phase entails holding in-depth talks and workshops.',
    },
    {
        year: 'Step 2',
        title: 'Product Feasibility Study',
        description:
            'Following the establishment of the project objectives, we carry out an extensive feasibility analysis to evaluate the viability of the suggested blockchain solution. To ascertain whether the solution can be implemented within the given limits, this entails examining technical, economic, and operational issues.',
    },
    {
        year: 'Step 3',
        title: 'Product Development',
        description:
            'After completing the feasibility study and defining the project scope, our team of knowledgeable blockchain developers starts working on the product. In order to produce a reliable and scalable product, this step entails designing and executing the blockchain solution in accordance with the established standards, making use of cutting-edge technologies and industry best practices.',
    },
    {
        year: 'Step 4',
        title: 'Support and Maintenance',
        description:
            'Our dedication to our clients doesn not stop with the blockchain solution successful deployment.To guarantee the blockchain network continuous seamless operation, we offer continuing support and maintenance services.This entails keeping an eye on performance, fixing any problems or defects that crop up, and applying updates or improvements as required to maintain the solution optimized and current.',
    },

];

const COLORS = ['primary', 'secondary', 'warning', 'success'];

// ----------------------------------------------------------------------

export default function Blockprocess() {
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
                        marginTop: "-2rem"
                    }}
                >
                    <Typography variant="h2">Our Blockchain Development Process</Typography>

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
