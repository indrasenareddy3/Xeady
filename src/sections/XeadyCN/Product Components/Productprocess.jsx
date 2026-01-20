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
        title: ' Ideation and Visual Prototyping',
        description:
            'We begin with ideation and brainstorming to provide creative concepts that are in line with your goals. We hone these concepts through group discussions and produce graphic prototypes to offer a concrete illustration of the suggested fixes.',
    },
    {
        year: 'Step 2',
        title: 'Product Planning',
        description:
            'Now that we have a clear vision, we move on to product planning. This include figuring out the main features, establishing the project objectives, and creating an extensive roadmap.We make sure that our plans are in line with your company goals and lay the groundwork for their effective implementation.',
    },
    {
        year: 'Step 3',
        title: 'Building an MVP',
        description:
            'The next step involves creating a Minimum Viable Product (MVP), which is essentially a condensed version of your product that includes the essential functions. This reduces time to market and lowers risks associated with large-scale development by enabling quick concept validation and user feedback collection',
    },
    {
        year: 'Step 4',
        title: 'Product Development',
        description:
            'After the MVP is proven to work, we move on to comprehensive product development. Our interdisciplinary team works closely with you to realize your vision by utilizing state-of-the-art technology and industry best practices to produce high-caliber, scalable solutions that surpass your expectations and satisfy your needs.',
    },
    {
        year: 'Step 5',
        title: 'Product Maturity',
        description:
            'Next comes the product maturity phase, which follows the launch. Here, we prioritize speed optimization, product scalability, and resolution of any problems or improvements found by data analysis and customer input. Keeping the product up to date with changing customer needs and market demands is our main priority.',
    },
    {
        year: 'Step 6',
        title: 'Product Re-engineering',
        description:
            'Maintaining innovation and improving your product is crucial as markets and technology change. We assess the product performance, pinpoint areas for improvement or modernization, and roll out tactical updates during the product re- engineering phase to maintain your product competitiveness and relevance.',
    },


];

const COLORS = ['primary', 'secondary', 'warning', 'primary', 'secondary', 'warning'];

// ----------------------------------------------------------------------

export default function Productprocess() {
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
                    <Typography variant="h2">How Do We Do It?</Typography>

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
