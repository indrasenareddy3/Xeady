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

import SvgColor from 'src/components/svg-color';

// ----------------------------------------------------------------------

const TIMELINES = [
  {
    icon: 'https://cdn-icons-png.flaticon.com/128/942/942799.png',
    title: 'Job Applications (10k / Year)',
    description:
      ' On their job application, candidates have their first chance to highlight their qualifications and areas of interest. Applicants should show a genuine interest in the company and tailor their materials to the job requirements. In order to attract top talent and enhance their brand, employers need to make sure that the application procedure is both straightforward and efficient.',
  },
  {
    icon: 'https://cdn-icons-png.flaticon.com/128/12199/12199354.png',
    title: 'Online Skills Assessment',
    description:
      ' Online skills assessments use exams or assignments to evaluate candidate abilities. They help companies find high performers and guide their hiring decisions. People with diverse backgrounds can showcase their skills in an equitable manner, which enhances the hiring process.',
  },
  {
    icon: 'https://cdn-icons-png.flaticon.com/128/942/942799.png',
    title: 'English Proficiency Test',
    description:
      ' Exams measuring a candidate skill in reading, writing, speaking, and listening are administered. Employers use these tests to ensure candidates have the communication skills in English needed to interact with others and succeed in the role.',
  },
  {
    icon: 'https://cdn-icons-png.flaticon.com/128/3222/3222637.png',
    title: 'Technical Interview',
    description:
      'During technical interviews, candidate technical skills are assessed through exercises like system design lectures or coding challenges. Employers use them to identify extraordinary talent, which helps them make informed recruiting decisions.',
  },
  {
    icon: 'https://cdn-icons-png.flaticon.com/128/10822/10822534.png',
    title: 'HR Round',
    description:
      'The HR round, which follows the interview and evaluation process, concentrates on how well candidates mesh with the company culture and values. HR staff members have talks to assess communication skills, teamwork, and alignment with business principles. Employers evaluate candidate enthusiasm and interest in the position while candidates become familiar with the values and business culture.',
  },
];

const COLORS = ['primary', 'secondary', 'warning', 'success', 'primary'];

// ----------------------------------------------------------------------

export default function Top1() {
  const mdUp = useResponsive('up', 'md');

  return (
    <Box
      sx={{
        py: { xs: 10, md: 15 },
      }}
    >
      <Container>
        <Stack
          spacing={3}
          sx={{
            mx: 'auto',
            textAlign: 'center',
            mb: { xs: 8, md: 10 },
          }}
        >
          <Typography variant="h2">Hiring the Top 1%</Typography>

          <Typography sx={{ color: 'text.secondary', fontSize: '19px' }}>
            Hiring the top 1 percent requires finding individuals with exceptional talent and
            ambition. Offering competitive salary and a pleasant work environment will help you
            attract and keep them while positioning your company for success.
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
                <SvgColor
                  sx={{
                    width: 55,
                    height: 55,
                    bgcolor: `${COLORS[index]}.main`, // Change icon background to match dot color
                    borderRadius: '10%',
                    p: 1, // Padding to keep the icon in the center
                  }}
                  src={value.icon}
                />

                <Typography variant="h4" sx={{ mt: 0.5, mb: 1 }}>
                  {value.title}
                </Typography>

                <Typography
                  style={{ fontSize: '18px' }}
                  variant="body2"
                  sx={{
                    color: 'text.secondary',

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
