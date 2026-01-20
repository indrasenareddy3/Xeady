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
    year: '2003',
    title: 'The Beginning',
    description:
      'Established as a software development company with a team of  talented engineers. Focused on core application development, helping businesses streamline operations.',
  },
  {
    year: '2010',
    title: 'Expanding Capabilities',
    description:
      'Grew steadily in size, expanding services to cover the full spectrum of IT Business. Ventured into providing staffing solutions to meet growing industry demand.Achieved CMMI level 3 certification',
  },
  {
    year: '2012',
    title: 'Reaching New Horizons',
    description:
      'Expanded our expertise to cater to major industries including retail, social media, and finance. Built long-lasting relationships with key clients, setting the foundation for future growth.',
  },
  {
    year: '2015',
    title: 'Scaling Up',
    description:
      'Achieved a milestone of 500+ employees as we diversified into new markets, including banking and e-commerce. Entered the global market, offering comprehensive software services to international clients.',
  },
  {
    year: '2017',
    title: 'Embracing Innovation',
    description:
      'Began incorporating AI and ML technology into our core services, enhancing our product offerings and creating intelligent business solutions for our clients.',
  },
  {
    year: '2018',
    title: 'Strategic Acquisitions',
    description:
      'Acquired a few small-scale companies to expand our portfolio and expertise in key technology areas. Strengthened our global presence, bringing innovative solutions to a broader market.',
  },
  {
    year: '2021',
    title: 'AI and ML Leadership',
    description:
      'Officially positioned ourselves as a leader in AI and ML technology, supporting clients with cutting-edge automation and analytics solutions. Developed proprietary AI-based solutions catering to sectors like retail and finance.',
  },
  {
    year: '2023',
    title: ' 25 Years of Excellence',
    description:
      'Celebrated 25 years of continuous growth, innovation, and client success. Reached a significant milestone of 1,000 employees, a testament to our commitment to quality and client satisfaction.',
  },
  {
    year: '2024',
    title: 'The Future of Technology',
    description:
      'Continue to deliver world-class software development, AI, and ML solutions, driving digital transformation across retail, social media, finance, banking, and e-commerce sectors. Looking forward to future innovations as we empower businesses globally.',
  },
];

const COLORS = ['primary', 'secondary', 'warning', 'success','primary', 'secondary', 'warning', 'success', 'primary'];

// ----------------------------------------------------------------------

export default function MarketingAboutStory() {
  const mdUp = useResponsive('up', 'md');

  return (
    <Box
      sx={{
        bgcolor: 'background.neutral',
        py: { xs: 10, md: 15 },
      }}
    >
      <Container>
        <Stack
          spacing={3}
          sx={{
            maxWidth: 480,
            mx: 'auto',
            textAlign: 'center',
            mb: { xs: 8, md: 10 },
          }}
        >
          <Typography variant="h2">Our Story</Typography>

          <Typography sx={{ color: 'text.secondary', fontSize: "19px", fontFamily: "sans-serif" }}>
          Investigate where we route and then accept our goals.   
                 </Typography>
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
                <Typography variant="overline" sx={{ color: `${COLORS[index]}.main` }}>
                  {value.year}
                </Typography>

                <Typography variant="h4" sx={{ mt: 0.5, mb: 1 }}>
                  {value.title}
                </Typography>

                <Typography
                  variant="body2"
                  sx={{
                    color: 'text.secondary',
                    fontSize: "18px",
                    fontFamily: "sans-serif",
                    maxWidth: { md: 560 },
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
