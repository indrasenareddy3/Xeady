import { useState, useCallback } from 'react';

import Box from '@mui/material/Box';
import Timeline from '@mui/lab/Timeline';
import TimelineDot from '@mui/lab/TimelineDot';
import Container from '@mui/material/Container';
import { useTheme } from '@mui/material/styles';
import TimelineItem from '@mui/lab/TimelineItem';
import Typography from '@mui/material/Typography';
import TimelineContent from '@mui/lab/TimelineContent';
import TimelineConnector from '@mui/lab/TimelineConnector';
import TimelineSeparator from '@mui/lab/TimelineSeparator';
import { Grid, Accordion, AccordionDetails, AccordionSummary, accordionSummaryClasses } from '@mui/material';

import { useResponsive } from 'src/hooks/use-responsive';

import { _faqsDe } from 'src/_mock';
import { bgGradient } from 'src/theme/css';

import Iconify from 'src/components/iconify';
// ----------------------------------------------------------------------


const TIMELINES = [
    {
        step: 'STEP 1',
        title: 'Ideation',
        description:
            'Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor. Aenean massa. Cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus.',
    },
    {
        step: 'STEP 2',
        title: 'Requirements',
        description:
            'Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor. Aenean massa. Cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus.',
    },
    {
        step: 'STEP 3',
        title: 'Design',
        description:
            'Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor. Aenean massa. Cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus.',
    },
    {
        step: 'STEP 4',
        title: 'Development',
        description:
            'Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor. Aenean massa. Cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus.',
    },
    {
        step: 'STEP 5',
        title: 'Testing',
        description:
            'Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor. Aenean massa. Cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus.',
    },
    {
        step: 'STEP 6',
        title: 'Deployment',
        description:
            'Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor. Aenean massa. Cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus.',
    },
    {
        step: 'STEP 7',
        title: 'Maintenance',
        description:
            'Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor. Aenean massa. Cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus.',
    },
];

const COLORS = ['primary', 'secondary', 'warning', 'success', 'primary', 'secondary', 'warning'];

// ----------------------------------------------------------------------

export default function DedWorks() {

    // For Accordotion
    // const mdUp = useResponsive('up', 'md');

    const [expanded, setExpanded] = useState(false);

    const handleChangeExpanded = useCallback(
        (panel) => (event, isExpanded) => {
            setExpanded(isExpanded ? panel : false);
        },
        []
    );


    // For Timeline
    const theme = useTheme();

    const mdUp = useResponsive('up', 'md');

    return (
        <Box
            sx={{
                ...bgGradient({

                    imgUrl: '/assets/background/overlay_2.jpg',
                }),
                color: 'common.white',
                py: { xs: 10, md: 15 },
                backgroundColor: "white",

            }}
        >
            <Container style={{ color: "black" }}>


                {/* <Typography
          sx={{
            mt: 3,
            mx: 'auto',
            opacity: 0.72,
            maxWidth: 480,
            textAlign: 'center',
            mb: { xs: 8, md: 10 },
            fontSize: "18px"
          }}
        >
          Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor.
          Aenean massa. Cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus.
        </Typography> */}

                <Grid container sx={{
                    pt: { xs: 5, md: 5 },
                    pb: { xs: 5, md: 5 },
                }} >
                    <Grid xs={12} md={6} lg={6} sx={{ padding: "1.3rem" }}>
                        <Timeline position={mdUp ? 'alternate' : 'right'} sx={{ padding: "7.5rem", marginTop: "-14rem" }} >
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
                                        <Typography variant="overline" sx={{ color: `${COLORS[index]}.main` }}>
                                            {value.step}
                                        </Typography>

                                        <Typography variant="h6" sx={{ mt: 0.5, mb: 1, color: "text.secondary" }}>
                                            {value.title}
                                        </Typography>
                                        {/* 
                <Typography
                  variant="body2"
                  sx={{
                    opacity: 0.72,
                    maxWidth: { md: 360 },
                    ...(index % 2 && {
                      ml: 'auto',
                      fontSize: "17px"
                    }),
                  }}
                >
                  {value.description}
                </Typography> */}
                                    </TimelineContent>
                                </TimelineItem>
                            ))}
                        </Timeline>
                    </Grid>

                    <Grid xs={12} md={6} lg={6} sx={{ marginTop: "-6rem", marginBottom: "4rem" }}>

                        {_faqsDe.map((faq) => (
                            <Accordion
                                key={faq.id}
                                expanded={expanded === faq.question}
                                onChange={handleChangeExpanded(faq.question)}
                            >
                                <AccordionSummary
                                    sx={{
                                        minHeight: 64,
                                        [`& .${accordionSummaryClasses.content}`]: {
                                            p: 0,
                                            m: 0,
                                        },
                                        [`&.${accordionSummaryClasses.expanded}`]: {
                                            bgcolor: 'action.selected',
                                        },
                                    }}
                                >
                                    <Typography variant="h6" sx={{ flexGrow: 1 }}>
                                        {faq.question}
                                    </Typography>

                                    <Iconify
                                        width={24}
                                        icon={expanded === faq.question ? 'carbon:subtract' : 'carbon:add'}
                                    />
                                </AccordionSummary>

                                <AccordionDetails sx={{ fontSize: "17px", fontFamily: "sans-serif" }}>{faq.answer}</AccordionDetails>
                            </Accordion>
                        ))}
                    </Grid>
                </Grid>
            </Container>
        </Box>
    );
}
