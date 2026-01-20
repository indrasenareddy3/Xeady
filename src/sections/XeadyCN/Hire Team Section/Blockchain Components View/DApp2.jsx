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
        title: 'Choose dApp Developers',
        description:
            'Choose a dApp developer with experience from our pool based on the technical specifications and needs of your project. We pair you up with professionals who meet the necessary qualifications.',
    },
    {
        year: 'Step 2',
        title: 'Integrate Team into Your Projects',
        description:
            'Integrate our committed developers into your current projects in a seamless manner. Our smooth onboarding procedure makes sure they fit in with your workflows and become productive team members right away.',
    },
    {
        year: 'Step 3',
        title: 'Scale On-demand',
        description:
            'You may easily grow or shrink your development team in response to project requirements. You can change the size of the team as needed with our flexible engagement approach, which guarantees efficient use of resources and project success.',
    },


];

const COLORS = ['primary', 'secondary', 'warning'];

// ----------------------------------------------------------------------

export default function DApp2() {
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
                    <Typography variant="h2">Hire Dedicated dApp Developers
                        in 3 Easy Steps</Typography>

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
