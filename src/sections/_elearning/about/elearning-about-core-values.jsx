import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Unstable_Grid2';
import Typography from '@mui/material/Typography';

// import Iconify from 'src/components/iconify';
import SvgColor from 'src/components/svg-color';

// ----------------------------------------------------------------------

const CORE_VALUES = [
  {
    title: ' Communicate',
    description: ' Developing a rapport with clear communication',
    icon: 'https://cdn-icons-png.flaticon.com/128/1239/1239608.png',
  },
  {
    title: 'Reinforce Trust',
    description: ' Establishing trust by actions as well as words',
    icon: 'https://cdn-icons-png.flaticon.com/128/1489/1489589.png',
  },
  {
    title: 'Humble',
    description: ' Acknowledging modesty as the cornerstone of growth.',
    icon: 'https://cdn-icons-png.flaticon.com/128/5462/5462889.png',
  },
  {
    title: ' Care',
    description: ' Fostering connections with genuine care.',
    icon: 'https://cdn-icons-png.flaticon.com/128/2966/2966334.png',
  },
  {
    title: ' Work With The Top 1% Talent',
    description: 'Use our top 1% talent to achieve unparalleled brilliance.',
    icon: 'https://cdn-icons-png.flaticon.com/128/2989/2989113.png',
  },
  {
    title: '  Nurture Deep Expertise',
    description: ' Reaching the highest level of competence via cultivation.',
    icon: 'https://cdn-icons-png.flaticon.com/128/5314/5314711.png',
  },
  {
    title: '   Inspire Innovation',
    description: 'Fostering creativity to push the boundaries of what is possible',
    icon: 'https://cdn-icons-png.flaticon.com/128/912/912278.png',
  },
  {
    title: '  Champion Integrity',
    description: 'Upholding honesty and transparency in every action',
    icon: 'https://cdn-icons-png.flaticon.com/128/819/819590.png',
  },
];

// ----------------------------------------------------------------------

export default function ElearningAboutCoreValues() {
  return (
    <Box
      sx={{
        overflow: 'hidden',
        bgcolor: 'background.neutral',
        py: { xs: 8, md: 15 },
        marginTop: '4rem',
      }}
    >
      <Container>
        <Stack sx={{ textAlign: 'center', marginBottom: '4rem' }}>
          <Typography variant="h2">Core Values</Typography>

          {/* <Typography sx={{ color: 'text.secondary', maxWidth: { md: 540 }, fontSize: "19px", fontFamily: 'sans-serif' }}>
          Excellence, innovation, togetherness, and integrity serve as our compass for greatness and mold our culture to have an effect.
          </Typography> */}
        </Stack>

        <Grid container spacing={8}>
          {CORE_VALUES.map((value) => (
            <Grid
              key={value.title}
              xs={12}
              sm={6}
              md={3}
              sx={{
                textAlign: { xs: 'center', md: 'left' },
              }}
            >
              {/* <Iconify icon={value.icon} width={48} sx={{ color: 'primary.main' }} /> */}
              <SvgColor
                src={value.icon}
                color="primary.main"
                sx={{
                  width: '64px',
                  height: '64px',
                }}
              />

              <Typography variant="h5" sx={{ mt: 5, mb: 2 }}>
                {value.title}
              </Typography>

              <Typography
                sx={{ color: 'text.secondary', fontFamily: 'sans-serif', fontSize: '18px' }}
              >
                {' '}
                {value.description}{' '}
              </Typography>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}
